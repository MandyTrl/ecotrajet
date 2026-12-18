import { useEffect, useMemo, useRef } from "react"
import { calculateHaversineDistance } from "../calculateHarvesineDistance"
import { findNearestAirport } from "../findNearestAirport"
import { Coordinates, TransportMode } from "../types"
import { CoordinatesType, SummaryData } from "../Context"

const MAX_GROUND_DISTANCE_KM = 5900
const MIN_FLIGHT_DISTANCE_KM = 150
const ALL_MODES = [
	TransportMode.Car,
	TransportMode.Bus,
	TransportMode.Train,
	TransportMode.Plane,
]
const GROUND_MODES = ALL_MODES.filter((mode) => mode !== TransportMode.Plane)

// Un vol n'a de sens que si chaque ville a un aéroport commercial proche et que ce n'est pas le même
const canFly = (from: Coordinates, to: Coordinates, distanceKm: number) => {
	if (distanceKm < MIN_FLIGHT_DISTANCE_KM) return false
	const departure = findNearestAirport(from)
	const arrival = findNearestAirport(to)
	return !!departure && !!arrival && departure.iata !== arrival.iata
}

export const useDistanceCalculator = (
	{ from, to }: CoordinatesType,
	updateSummary: (data: Partial<SummaryData>) => void
) => {
	const distance = useMemo(
		() =>
			from && to
				? calculateHaversineDistance(from.lon, from.lat, to.lon, to.lat)
				: 0,
		[from, to]
	)


	const lastDistanceRef = useRef(distance)
	useEffect(() => {
		if (lastDistanceRef.current === distance) return
		lastDistanceRef.current = distance
		updateSummary({ distance })
	}, [distance, updateSummary])

	const availableModes = useMemo(() => {
		if (!from || !to) return ALL_MODES
		const isPlaneAvailable = canFly(from, to, distance)
		if (distance > MAX_GROUND_DISTANCE_KM)
			return isPlaneAvailable ? [TransportMode.Plane] : []
		return isPlaneAvailable ? ALL_MODES : GROUND_MODES
	}, [from, to, distance])

	return { distance, availableModes }
}
