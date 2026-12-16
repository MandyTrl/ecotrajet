"use client"
import { useContext } from "react"
import { SummaryContext } from "@/app/utils/Context"

export const CarbonGapChart = () => {
	const { summary } = useContext(SummaryContext)
	const actual = summary.carbonEmission / 1000 //converti en tonnes
	const target = 2 //objectif en tonnes de CO₂/an
	const percentage = (actual / target) * 100
	const strokeDasharray = `${percentage} 100`

	const getStrokeClassName = () => {
		if (percentage < 30) return "stroke-brand"
		if (percentage < 50) return "stroke-warning"
		return "stroke-danger"
	}

	return (
		<div className="flex flex-col items-center mt-5 md:mt-0 order-first">
			<svg width="200" height="200" viewBox="0 0 42 42" className="-rotate-90">
				{/* Cercle de fond */}
				<circle
					cx="21"
					cy="21"
					r="15.9155"
					fill="none"
					stroke="gray"
					strokeWidth="4.5"
					className="opacity-20 dark:stroke-gray-600"
				/>
				{/* Cercle des émissions réelles */}
				<circle
					cx="21"
					cy="21"
					r="15.9155"
					fill="none"
					strokeWidth="4.5"
					strokeDasharray={strokeDasharray}
					className={`${getStrokeClassName()} transition-all duration-500 ease-in-out`}
				/>
				{/* Texte au centre avec rotation inverse */}
				<text
					x="50%"
					y="50%"
					dominantBaseline="middle"
					textAnchor="middle"
					className="text-[6px] font-bold fill-current"
					transform="rotate(90 21 21)">
					{percentage.toFixed(1)}%
				</text>
			</svg>

			<p className="mt-2 text-sm text-ink-muted">
				{actual.toFixed(2)} t CO₂ / {target} t CO₂
			</p>

			<p>Impact sur votre bilan annuel</p>
		</div>
	)
}
