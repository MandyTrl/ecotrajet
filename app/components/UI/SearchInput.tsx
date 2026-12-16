import clsx from "clsx"
import { ChangeEvent, FocusEventHandler, ReactNode } from "react"

type InputProps = {
	name: string
	labelName: string
	hideLabel?: boolean
	placeholder: string
	minLength?: number
	type: string
	selectedValue: string
	error?: boolean
	action?: ReactNode
	onSelect: (value: string) => void
	onBlur: FocusEventHandler
}

const SearchInput = ({
	name,
	labelName,
	hideLabel = true,
	placeholder,
	type,
	selectedValue,
	error,
	action,
	onSelect,
	onBlur,
}: InputProps) => {
	const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
		onSelect(e.target.value)
	}

	return (
		<div className="flex flex-col gap-1">
			<label
				htmlFor={name}
				className={hideLabel ? "sr-only" : "text-sm font-medium text-gray-700"}>
				{labelName}
			</label>

			<div
				className={clsx(
					"w-full flex items-center justify-around my-0.5 rounded-md border-b dark:border",
					error
						? "bg-field-error border-red-500/50 focus-within:border-red-500"
						: "bg-field border-field-border focus-within:border-brand"
				)}>
				<input
					id={name}
					name={name}
					placeholder={placeholder}
					type={type}
					className={clsx(
						"flex-1 py-2 px-3 bg-transparent placeholder:text-sm focus:outline-hidden",
						error && "text-field-error-ink placeholder:text-field-error-ink/70"
					)}
					value={selectedValue}
					onChange={handleInputChange}
					onBlur={onBlur}
					autoComplete="off"
					aria-invalid={error}
				/>
				{action}
				{selectedValue.length >= 2 && (
					<button
						type="button"
						onClick={() => onSelect("")}
						className={clsx(
							"py-1 px-3 font-medium",
							error
								? "text-field-error-ink/80 hover:text-field-error-ink"
								: "text-emerald-700 hover:text-emerald-900 dark:text-mint dark:hover:text-white"
						)}
						aria-label="Effacer la saisie">
						x
					</button>
				)}
			</div>
		</div>
	)
}

export default SearchInput
