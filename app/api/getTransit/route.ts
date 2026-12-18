import { NextRequest, NextResponse } from "next/server"
import polyline from "@mapbox/polyline"
import { version } from "@/package.json"
import { haversineKm } from "@/app/utils/calculateHarvesineDistance"

type TransitLeg = {
	mode: string
	startTime: string
	endTime: string
	legGeometry: { points: string; precision: number }
}

// City centers without metro (tram only) are often > 15 min walk from the station
const MAX_WALK_TO_STATION_S = "2700"

// Fixed weekday morning: a late-evening search would return next-day departures
const nextTuesdayMorning = () => {
	const date = new Date()
	date.setUTCDate(date.getUTCDate() + ((2 - date.getUTCDay() + 7) % 7 || 7))
	date.setUTCHours(9, 0, 0, 0)
	return date.toISOString()
}

const pathKm = (points: [number, number][]) =>
	points
		.slice(1)
		.reduce(
			(sum, [lat, lon], i) => sum + haversineKm(points[i][1], points[i][0], lon, lat),
			0
		)

export async function POST(req: NextRequest) {
	try {
		const { from, to } = await req.json()

		if (!from || !to) {
			return NextResponse.json(
				{ error: "Missing or invalid body parameters" },
				{ status: 400 }
			)
		}

		// ORS order is [lon, lat], Transitous expects "lat,lon"
		const params = new URLSearchParams({
			fromPlace: `${from[1]},${from[0]}`,
			toPlace: `${to[1]},${to[0]}`,
			transitModes: "RAIL",
			numItineraries: "1",
			maxPreTransitTime: MAX_WALK_TO_STATION_S,
			maxPostTransitTime: MAX_WALK_TO_STATION_S,
			time: nextTuesdayMorning(),
		})

		const response = await fetch(
			`https://api.transitous.org/api/v6/plan?${params}`,
			// Required by the Transitous usage policy: app name, version and contact
			{ headers: { "User-Agent": `ecotrajet/${version} (+https://github.com/MandyTrl/ecotrajet)` } }
		)

		if (!response.headers.get("content-type")?.includes("application/json")) {
			throw new Error(`Transitous unavailable (HTTP ${response.status})`)
		}

		const data = await response.json()

		if (!response.ok) {
			throw new Error(data.error || `Transitous error (HTTP ${response.status})`)
		}

		// No timetable data for this area: the caller falls back to the ORS road route
		const itinerary = data.itineraries?.[0]
		if (!itinerary) {
			return NextResponse.json({ route: null, noRouteFound: true })
		}

		const legs = (itinerary.legs as TransitLeg[]).map((leg) => ({
			...leg,
			points: polyline.decode(leg.legGeometry.points, leg.legGeometry.precision),
		}))

		// Walking to and from stations emits no CO2 and is not travel time: only vehicle legs count
		const vehicleLegs = legs.filter(({ mode }) => mode !== "WALK")
		const distanceKm = vehicleLegs.reduce((sum, { points }) => sum + pathKm(points), 0)
		const durationMs =
			Date.parse(vehicleLegs.at(-1)!.endTime) - Date.parse(vehicleLegs[0].startTime)

		return NextResponse.json({
			distance: distanceKm.toFixed(2),
			durationMin: Math.round(durationMs / 60000),
			route: legs.flatMap(({ points }) => points.map(([lat, lon]) => ({ lat, lon }))),
			noRouteFound: false,
		})
	} catch (error: unknown) {
		const errorMessage =
			error instanceof Error ? error.message : "Internal server error"
		console.error("Error:", errorMessage)
		return NextResponse.json({ error: errorMessage }, { status: 500 })
	}
}
