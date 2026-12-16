import { Transport, TransportMode } from "../utils/types"
import { TRANSPORT_MODES } from "../utils/datas/transportModes"
import IconBtn from "./UI/Buttons/IconBtn"

type TransportSelectorProps = {
	transport: Transport | null
	onSelectTransport: (mode: Transport) => void
	availableModes: TransportMode[]
}

export const TransportSelector = ({
	transport,
	onSelectTransport,
	availableModes,
}: TransportSelectorProps) => {
	return (
		<div className="w-full flex items-center mt-5 gap-x-3">
			<p className="font-semibold text-base">En :</p>
			{Object.values(TransportMode).map((type) => {
				const { name, Icon } = TRANSPORT_MODES[type]
				const isDisabled = !availableModes.includes(type)
				const isActive = transport ? type === transport.type : false

				return (
					<IconBtn
						key={type}
						transport={type}
						isActive={isActive}
						isDisabled={isDisabled}
						onClick={() => !isDisabled && onSelectTransport({ type, name })}
						Icon={Icon}
					/>
				)
			})}
		</div>
	)
}
