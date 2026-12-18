import { TransportMode } from "./types"

type Route = { lat: number; lon: number }[]

export type RouteResult = {
	distanceKm: number
	route: Route | null
	noRouteFound: boolean
}

// The bus drives on the same roads as the car, so it shares its distance
export const getORSProfile = (mode: TransportMode) =>
	mode === TransportMode.Car || mode === TransportMode.Bus ? "driving-car" : "cycling-regular"

const fetchRoute = async (
	from: number[],
	to: number[],
	mode: TransportMode,
	distanceKm: number
): Promise<RouteResult | null> => {
	try {
		const response = await fetch("/api/getDistance", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ from, to, mode, distance: distanceKm }),
		})
		const data = await response.json()

		// The caller falls back to the straight-line distance: a warning, not an error
		if (!response.ok) {
			console.warn(`Route unavailable, straight-line distance used: ${data.error}`)
			return null
		}
		return {
			distanceKm: Number(data.distance) || distanceKm,
			route: data.route,
			noRouteFound: data.noRouteFound,
		}
	} catch (error) {
		console.error("Error fetching distance:", error)
		return null
	}
}

// One ORS call per profile, in parallel: train and bus share the same one
export const fetchRoutes = async (
	from: number[],
	to: number[],
	modes: TransportMode[],
	distanceKm: number
) => {
	const modeByProfile = new Map(modes.map((mode) => [getORSProfile(mode), mode]))
	const entries = await Promise.all(
		[...modeByProfile].map(
			async ([profile, mode]) =>
				[profile, await fetchRoute(from, to, mode, distanceKm)] as const
		)
	)
	const routes = new Map(entries)
	return (mode: TransportMode) => routes.get(getORSProfile(mode)) ?? null
}
