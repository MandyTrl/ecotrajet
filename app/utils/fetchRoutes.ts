import { TransportMode } from "./types"

type Route = { lat: number; lon: number }[]

export type RouteResult = {
	distanceKm: number
	route: Route | null
	noRouteFound: boolean
	durationMin?: number
}

const fetchRoute = async (
	endpoint: string,
	from: number[],
	to: number[],
	distanceKm: number
): Promise<RouteResult | null> => {
	try {
		const response = await fetch(endpoint, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ from, to, distance: distanceKm }),
		})
		const data = await response.json()

		// The caller falls back to another distance: a warning, not an error
		if (!response.ok) {
			console.warn(`Route unavailable (${endpoint}): ${data.error}`)
			return null
		}
		return {
			distanceKm: Number(data.distance) || distanceKm,
			route: data.route,
			noRouteFound: data.noRouteFound,
			durationMin: data.durationMin,
		}
	} catch (error) {
		console.error("Error fetching distance:", error)
		return null
	}
}

// Car and bus share the ORS road route, train uses Transitous timetables, in parallel.
// Transitous coverage depends on published timetables: the ORS road distance is the fallback.
export const fetchRoutes = async (
	from: number[],
	to: number[],
	modes: TransportMode[],
	distanceKm: number
) => {
	const hasTrain = modes.includes(TransportMode.Train)
	const [roadRoute, trainRoute] = await Promise.all([
		modes.length ? fetchRoute("/api/getDistance", from, to, distanceKm) : null,
		hasTrain ? fetchRoute("/api/getTransit", from, to, distanceKm) : null,
	])

	return (mode: TransportMode) => {
		if (mode !== TransportMode.Train) return roadRoute
		if (trainRoute && !trainRoute.noRouteFound) return trainRoute
		// No timetable: road distance, straight line on the map, duration estimated from average speeds
		return (
			roadRoute && {
				...roadRoute,
				route: [
					{ lat: from[1], lon: from[0] },
					{ lat: to[1], lon: to[0] },
				],
				durationMin: undefined,
			}
		)
	}
}
