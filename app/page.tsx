import { Calculator } from "./components/Calculator"
import { WalkingSection } from "./components/WalkingSection"
import { MapContainer } from "./components/UI/MapContainer"
import { CarbonResult } from "./components/CarbonResult/Layout"
import { ParallaxEffect } from "./components/ParallaxEffect"

export default function Home() {
	return (
		<div className="w-full">
			<h1 className="w-full mb-3 md:mb-8 text-xl text-left lg:text-center md:text-2xl lg:text-3xl font-medium">
				Calcule l&apos;empreinte carbone de ton prochain voyage
			</h1>

			<WalkingSection />

			<div className="flex flex-col lg:flex-row lg:items-stretch lg:gap-x-10">
				<Calculator />
				<MapContainer />
			</div>

			<CarbonResult />

			<ParallaxEffect />
		</div>
	)
}
