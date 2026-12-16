"use client"
import dynamic from "next/dynamic"
import Link from "next/link"

const Map = dynamic(() => import("../Map").then((mod) => mod.Map), {
	ssr: false,
})

export const MapContainer = () => {
	return (
		<div className="flex flex-col gap-2">
			<div className="h-72 md:h-80 lg:h-auto lg:min-h-80 lg:flex-1 overflow-clip rounded-xl border border-line">
				<Map />
			</div>

			<div className="text-xs text-right text-ink-muted pr-1">
				<Link
					href="https://leafletjs.com"
					target="_blank"
					rel="noopener noreferrer"
					className="underline">
					Leaflet
				</Link>

				<span>
					🍃 | ©{" "}
					<Link
						href="https://www.openstreetmap.org/copyright"
						target="_blank"
						rel="noopener noreferrer"
						className="underline">
						OpenStreetMap
					</Link>{" "}
					contributors, ©{" "}
					<Link
						href="https://carto.com/attribution/"
						target="_blank"
						rel="noopener noreferrer"
						className="underline">
						CARTO
					</Link>
				</span>
			</div>
		</div>
	)
}
