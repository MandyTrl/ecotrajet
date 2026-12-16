"use client"
import { useContext } from "react"
import clsx from "clsx"
import { MessageCircleExclamationPoint } from "lucide-react"
import { Summary } from "./Summary"
import { SummaryHeader } from "./SummaryHeader"
import { CarbonGapChart } from "./CarbonGapChart"
import { CarbonEquivalences } from "./CarbonEquivalences"
import { ComparisonBars } from "./ComparisonBars"
import { ComparisonCards } from "./ComparisonCards"
import { SummaryContext, CoordinatesContext } from "@/app/utils/Context"

export const CarbonResult = () => {
	const { summary } = useContext(SummaryContext)
	const { coordinates } = useContext(CoordinatesContext)

	return (
		<div
			id="resultat"
			className={clsx("scroll-mt-28", !summary.isSummaryVisible && "hidden")}>
			{summary.noRouteFound && (
				<div className="w-fit my-5 text-alert text-sm font-medium">
					<div className="flex items-center font-semibold mb-3">
						<MessageCircleExclamationPoint
							size={20}
							strokeWidth={2}
							className="mr-1"
						/>
						<p>Précisions</p>
					</div>
					<p className="w-fit">
						ORS ne supporte pas les trajets intercontinentaux. Vous avez une
						estimation de la distance et de l&apos;empreinte carbone sans route
						précise.
					</p>
				</div>
			)}
			<p className="w-full mb-6 md:mb-8 text-xl text-left md:text-2xl lg:text-3xl font-medium">
				Résultat
			</p>

			<div className="md:flex md:justify-center md:p-8 lg:p-10 md:rounded-card md:border border-line">
				<div className="w-fit flex flex-col md:items-end lg:flex-row lg:gap-x-16">
					<div>
						<SummaryHeader coordinates={coordinates} />

						<div className="w-full flex flex-col md:flex-row md:items-end md:order-last lg:gap-x-14">
							<Summary />
							<CarbonEquivalences />
						</div>
					</div>

					<CarbonGapChart />
				</div>
			</div>

			{summary.comparison.length > 1 && (
				<section className="mt-10 md:mt-14">
					<h2 className="mb-6 text-xl md:text-2xl font-medium">
						Et avec les autres moyens de transport ?
					</h2>

					{/* Temporary: both variants side by side until one is chosen */}
					<div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
						{[
							{ label: "Variante A · barres", Variant: ComparisonBars },
							{ label: "Variante B · cartes", Variant: ComparisonCards },
						].map(({ label, Variant }) => (
							<div key={label} className="md:p-8 md:rounded-card md:border border-line">
								<p className="mb-4 text-xs uppercase tracking-wider text-ink-muted">{label}</p>
								<Variant comparison={summary.comparison} selectedMode={summary.transport?.type ?? null} />
							</div>
						))}
					</div>
				</section>
			)}
		</div>
	)
}
