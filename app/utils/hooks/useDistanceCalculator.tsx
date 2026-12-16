import { useEffect, useMemo } from "react"
import { calculateHaversineDistance } from "../calculateHarvesineDistance"
import { TransportMode } from "../types"
import { CoordinatesType, SummaryData } from "../Context"

const MAX_GROUND_DISTANCE_KM = 5900
const ALL_MODES = [
	TransportMode.Car,
	TransportMode.Bus,
	TransportMode.Train,
	TransportMode.Plane,
]

export const useDistanceCalculator = (
	{ from, to }: CoordinatesType,
	updateSummary: (data: Partial<SummaryData>) => void
) => {
	const distance = useMemo(
		() =>
			from && to
				? calculateHaversineDistance(from.lat, from.lon, to.lat, to.lon)
				: 0,
		[from, to]
	)

	useEffect(() => {
		updateSummary({ distance })
	}, [distance, updateSummary])

	const availableModes =
		distance > MAX_GROUND_DISTANCE_KM ? [TransportMode.Plane] : ALL_MODES

	return { availableModes }
}
