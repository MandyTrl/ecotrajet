import { TransportMode } from "./types"

// ART: Paris–Lyon ≈ 6 h by coach for ≈ 465 km of road
const BUS_SPEED_KMH = 75
// Average airliner cruise speed + taxi, take-off, climb and descent
const PLANE_SPEED_KMH = 800
const PLANE_GROUND_MIN = 30

// Train fallback when no timetable is found: regional (RE 70–90 km/h), intercity (~100 km/h),
// high-speed network average (ARAFER 2016: 155 km/h, slowed by conventional lines)
const trainSpeedKmh = (distanceKm: number) =>
	distanceKm < 100 ? 70 : distanceKm <= 400 ? 100 : 155

const toMin = (distanceKm: number, speedKmh: number) =>
	Math.round((distanceKm / speedKmh) * 60)

// Car (ORS) and train (Transitous) come with a measured duration; bus, plane and train fallback are estimated
export const getDurationMin = (
	mode: TransportMode,
	distanceKm: number,
	measuredMin?: number
): number | undefined => {
	if (mode === TransportMode.Bus) return toMin(distanceKm, BUS_SPEED_KMH)
	if (mode === TransportMode.Plane)
		return toMin(distanceKm, PLANE_SPEED_KMH) + PLANE_GROUND_MIN
	if (mode === TransportMode.Train)
		return measuredMin ?? toMin(distanceKm, trainSpeedKmh(distanceKm))
	return measuredMin
}

// 45 → "45 min", 125 → "2 h 05", 120 → "2 h"
export const formatDuration = (minutes: number) => {
	const hours = Math.floor(minutes / 60)
	const rest = minutes % 60
	if (!hours) return `${rest} min`
	return rest ? `${hours} h ${String(rest).padStart(2, "0")}` : `${hours} h`
}
