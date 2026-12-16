import airports from "./datas/filtered_airports.json"
import { calculateHaversineDistance } from "./calculateHarvesineDistance"
import { Airport, Coordinates } from "./types"

const MAX_AIRPORT_ACCESS_KM = 100

export const findNearestAirport = (
	{ lat, lon }: Coordinates,
	maxDistanceKm = MAX_AIRPORT_ACCESS_KM
): Airport | null => {
	let nearest: Airport | null = null
	let nearestKm = maxDistanceKm

	for (const airport of airports as Airport[]) {
		const km = calculateHaversineDistance(lon, lat, airport.lon, airport.lat)
		if (km <= nearestKm) {
			nearest = airport
			nearestKm = km
		}
	}

	return nearest
}
