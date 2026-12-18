import { LucideIcon } from "lucide-react"

enum TransportMode {
	Plane = "plane",
	Train = "train",
	Bus = "bus",
	Car = "car",
}

type Transport = {
	type: TransportMode
	name: string
}

type TransportMeta = {
	name: string
	Icon: LucideIcon
}

type ModeComparison = {
	mode: TransportMode
	distanceKm: number
	emissionKg: number
	durationMin?: number
}

type Coordinates = {
	lat: number
	lon: number
}

type City = {
	name: string
	coordinates: Coordinates | null
}

type CityORS = {
	name: string
	coordinates: [number, number]
}

type Airport = Coordinates & { iata: string }

type Equivalence = {
	emoji: string
	label: string
	value: number
}

export { TransportMode }
export type {
	Airport,
	City,
	CityORS,
	TransportMeta,
	ModeComparison,
	Transport,
	Coordinates,
	Equivalence,
}
