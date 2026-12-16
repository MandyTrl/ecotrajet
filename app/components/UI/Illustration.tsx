"use client"
import Image, { StaticImageData } from "next/image"
import clsx from "clsx"
import { useBreakpoint } from "@/app/utils/hooks/useBreakpoints"

type IllustrationProps = {
	source: string | StaticImageData
	description?: string
	center?: boolean
	className?: string
	loading?: "eager" | "lazy"
}

export const Illustration = ({
	source,
	description,
	center,
	className,
	loading,
}: IllustrationProps) => {
	const bp = useBreakpoint()
	const isMobile = bp === "mobile"

	return (
		<Image
			src={source}
			width={isMobile ? 300 : 450}
			height={isMobile ? 300 : 450}
			alt={description ? description : ""}
			aria-hidden={description ? true : false}
			loading={loading}
			className={clsx(center ? "mx-auto" : "mx-auto lg:mx-0", className)}
		/>
	)
}
