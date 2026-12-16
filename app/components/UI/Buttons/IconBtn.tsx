"use client"
import clsx from "clsx"
import { LucideIcon } from "lucide-react"
import { TransportMode } from "@/app/utils/types"
import { CarpoolingBtn } from "../Buttons/CarpoolingBtn"
import { SummaryContext } from "@/app/utils/Context"
import { useContext } from "react"

type IconBtnProps = {
	transport: TransportMode
	isActive: boolean
	isDisabled: boolean
	Icon: LucideIcon
	onClick?: () => void
}

const IconButton = ({
	transport,
	isActive,
	isDisabled,
	Icon,
	onClick,
}: IconBtnProps) => {
	const transportIsCar = transport === TransportMode.Car
	const { updateSummary } = useContext(SummaryContext)

	const handleClick = () => {
		if (onClick) {
			onClick()
			updateSummary({ passengers: 1 })
		}
	}

	return (
		<div className="w-fit relative">
			<button
				key={transport}
				aria-label={`Mode de transport : ${transport}`}
				onClick={handleClick}
				disabled={isDisabled}
				className={clsx(
					"w-fit rounded-lg p-2 border ease-in-out duration-150 transition-all",
					isDisabled
						? "bg-disabled text-on-disabled border-transparent cursor-not-allowed"
						: isActive
							? "bg-emerald-100 text-forest border-emerald-700 dark:bg-mint dark:border-mint"
							: "bg-emerald-100 text-forest border-transparent hover:border-brand-deep dark:bg-field dark:text-mint dark:border-field-border dark:hover:border-mint"
				)}>
				<Icon size={28} strokeWidth={1} />
			</button>

			{transportIsCar && isActive && <CarpoolingBtn />}
		</div>
	)
}

export default IconButton
