"use client"
import { useContext } from "react"
import clsx from "clsx"
import { MessageCircleExclamationPoint } from "lucide-react"
import { ResultCard } from "./ResultCard"
import { SummaryContext } from "@/app/utils/Context"

export const CarbonResult = () => {
	const { summary } = useContext(SummaryContext)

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
			<ResultCard />
		</div>
	)
}
