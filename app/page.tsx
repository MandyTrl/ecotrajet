import { Calculator } from "./components/Calculator"
import { WalkingSection } from "./components/WalkingSection"
import { MapContainer } from "./components/UI/MapContainer"
import { CarbonResult } from "./components/CarbonResult/Layout"
import { ParallaxEffect } from "./components/ParallaxEffect"

export default function Home() {
	return (
		<div className="w-full flex flex-col gap-16 md:gap-24">
			<section>
				<h1 className="w-full mb-3 md:mb-8 text-xl text-left lg:text-center md:text-2xl lg:text-3xl font-medium">
					Calcule l&apos;empreinte carbone de ton prochain voyage
				</h1>

				<WalkingSection />
			</section>

			<section className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16 md:p-8 lg:p-10 md:rounded-card md:border border-line">
				<Calculator />
				<MapContainer />
			</section>

			<CarbonResult />

			<ParallaxEffect />
		</div>
	)
}
