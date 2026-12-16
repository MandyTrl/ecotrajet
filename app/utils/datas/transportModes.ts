import { Plane, TrainFront, BusFront, CarFront } from "lucide-react"
import { TransportMeta, TransportMode } from "../types"

export const TRANSPORT_MODES: Record<TransportMode, TransportMeta> = {
	[TransportMode.Plane]: { name: "Avion", Icon: Plane },
	[TransportMode.Train]: { name: "Train", Icon: TrainFront },
	[TransportMode.Bus]: { name: "Bus", Icon: BusFront },
	[TransportMode.Car]: { name: "Voiture", Icon: CarFront },
}

// Theme-aware identity color, tokens in globals.css
export const modeColor = (mode: TransportMode) => `var(--mode-${mode})`
