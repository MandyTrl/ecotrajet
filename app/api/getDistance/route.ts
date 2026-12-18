import { NextRequest, NextResponse } from "next/server"
import polyline from "@mapbox/polyline"

// Car and bus share the road route
const ORS_PROFILE = "driving-car"

export async function POST(req: NextRequest) {
	try {
		const { from, to, distance } = await req.json()

		if (!from || !to || !distance) {
			return NextResponse.json(
				{ error: "Missing or invalid body parameters" },
				{ status: 400 }
			)
		}

		const apiKey = process.env.ORS_API_KEY
		if (!apiKey) {
			return NextResponse.json({ error: "API key is missing" }, { status: 500 })
		}

		const headers: HeadersInit = {
			"Content-Type": "application/json",
			Authorization: apiKey,
		}

		const fetchRoute = async (radius = 500, attempt = 1, maxAttempts = 5) => {
			const url = `https://api.heigit.org/openrouteservice/v2/directions/${ORS_PROFILE}`

			const body = {
				coordinates: [from, to],
				radiuses: [radius, radius], //rayon de recherche
				options: { avoid_features: [] }, //active les ferries
			}

			const response = await fetch(url, {
				method: "POST",
				headers: headers,
				body: JSON.stringify(body),
			})

			// ORS répond par une page HTML quand un profil est indisponible (ex. 503 maintenance)
			if (!response.headers.get("content-type")?.includes("application/json")) {
				throw new Error(`ORS unavailable for ${ORS_PROFILE} (HTTP ${response.status})`)
			}

			const data = await response.json()

			// Sans ce garde-fou, une clé invalide serait masquée en "aucun trajet trouvé"
			if (response.status === 401 || response.status === 403) {
				throw new Error("ORS authentication failed: check ORS_API_KEY")
			}

			// Gestion des trajets impossibles (intercontinenteaux - ou pas de route exploitable proche de trouvée)
			if (!data.routes || data.routes.length === 0) {
				return {
					route: null,
					noRouteFound: true,
					distance: distance.toFixed(2),
				}
			}

			const routeData = data.routes[0]

			// si l'API renvoie une distance on la conserve; sinon on utilise celle de la méthode d'Haversine
			const distanceKm = routeData.summary?.distance
				? (routeData.summary.distance / 1000).toFixed(2)
				: distance.toFixed(2)

			// décodage de la polyline
			const route = polyline.decode(routeData.geometry).map(([lat, lon]) => ({
				lat,
				lon,
			}))

			if (response.ok) {
				return {
					distance: distanceKm,
					durationMin: Math.round(routeData.summary.duration / 60), // ORS gives seconds
					route,
					noRouteFound: false,
				}
			}

			//si code erreur 2010, nouvel appel avec un +grd radius et ferries activés
			if (data.error?.code === 2010) {
				console.warn(
					`📍 Point non routable: tentative ${attempt} avec un rayon de ${radius}m`
				)

				if (attempt < maxAttempts) {
					return fetchRoute(radius * 2, attempt + 1, maxAttempts)
				} else {
					console.log(data.error.message)
					throw new Error(
						"Unable to find routable points even after maximum attempts."
					)
				}
			}
			throw new Error(data.error?.message || "Unknown error occurred")
		}

		const datas = await fetchRoute()

		return NextResponse.json(datas)
	} catch (error: unknown) {
		const errorMessage =
			error instanceof Error ? error.message : "Internal server error"
		console.error("Error:", errorMessage)
		return NextResponse.json({ error: errorMessage }, { status: 500 })
	}
}
