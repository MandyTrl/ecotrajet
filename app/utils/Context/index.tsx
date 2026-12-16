"use client"
import {
	createContext,
	ReactNode,
	useState,
	useCallback,
} from "react"
import { Coords, fetchUserLocation } from "../fetchUserLocation"
import { ModeComparison, Transport } from "../types"

// UserLocation Context
export type UserLocationContextProps = {
	userLocation: Coords | null
	handleUserLocation: () => Promise<Coords>
}

export const UserLocationContext = createContext<UserLocationContextProps>({
	userLocation: null,
	handleUserLocation: fetchUserLocation,
})

// Coordinates Context
export type CoordinatesType = {
	from: { name: string; lat: number; lon: number } | null
	to: { name: string; lat: number; lon: number } | null
}

export type CoordinatesContextProps = {
	coordinates: CoordinatesType
	handleCoordinates: ({ from, to }: CoordinatesType) => void
}

export const CoordinatesContext = createContext<CoordinatesContextProps>({
	coordinates: { from: null, to: null },
	handleCoordinates: () => {},
})

// Summary Context
export type SummaryData = {
	transport: Transport | null
	distance: number
	route: { lat: number; lon: number }[] | null
	noRouteFound: boolean
	carbonEmission: number
	passengers: number
	isSummaryVisible: boolean
	drawPlaneRoute: boolean
	comparison: ModeComparison[]
}

export type SummaryContextProps = {
	summary: SummaryData
	updateSummary: (data: Partial<SummaryData>) => void
}

export const SummaryContext = createContext<SummaryContextProps>({
	summary: {
		transport: null,
		distance: 0,
		route: null,
		noRouteFound: false,
		carbonEmission: 0,
		passengers: 1,
		isSummaryVisible: false,
		drawPlaneRoute: false,
		comparison: [],
	},
	updateSummary: () => {},
})

// Provider pour encapsuler la logique de gestion des états
export const AppProviders = ({ children }: { children: ReactNode }) => {
	const [userLocation, setUserLocation] = useState<Coords | null>(null)

	const [coordinates, setCoordinates] = useState<CoordinatesType>({
		from: null,
		to: null,
	})

	const [summary, setSummary] = useState<SummaryData>({
		transport: null,
		distance: 0,
		route: null,
		noRouteFound: false,
		carbonEmission: 0,
		passengers: 1,
		isSummaryVisible: false,
		drawPlaneRoute: false,
		comparison: [],
	})

	const updateSummary = useCallback((data: Partial<SummaryData>) => {
		setSummary((prev) => ({ ...prev, ...data }))
	}, [])

	const handleCoordinates = ({
		from,
		to,
	}: {
		from?: { name: string; lat: number; lon: number } | null
		to?: { name: string; lat: number; lon: number } | null
	}) => {
		setCoordinates((prev) => ({
			from: from !== undefined ? from : prev.from,
			to: to !== undefined ? to : prev.to,
		}))
	}

	const handleUserLocation = useCallback(async () => {
		const location = await fetchUserLocation()
		setUserLocation(location)
		return location
	}, [])

	return (
		<UserLocationContext.Provider
			value={{
				userLocation,
				handleUserLocation,
			}}>
			<CoordinatesContext.Provider
				value={{
					coordinates,
					handleCoordinates,
				}}>
				<SummaryContext.Provider value={{ summary, updateSummary }}>
					{children}
				</SummaryContext.Provider>
			</CoordinatesContext.Provider>
		</UserLocationContext.Provider>
	)
}
