"use client"
import Link from "next/link"
import Image from "next/image"
import clsx from "clsx"
import { useBreakpoint } from "@/app/utils/hooks/useBreakpoints"
import { MobileNav } from "./MobileNav"
import { Navigation } from "./Navigation"
import ThemeToggle from "../UI/ThemeToggle"

const logoClassName = "w-[100px] lg:w-[150px]"

export const Navbar = () => {
	const bp = useBreakpoint()
	const isMobile = bp === "mobile"

	return (
		<header
			className={clsx(
				isMobile && "sticky top-0 z-1200 shadow-xs",
				"w-full px-5 lg:px-16 bg-surface flex items-center justify-between"
			)}>
			<Link href="/">
				<Image
					src="/logo.svg"
					alt="ecotrajet"
					width={150}
					height={60}
					priority
					className={clsx(logoClassName, "dark:hidden")}
				/>
				<Image
					src="/logo-dm.svg"
					alt="ecotrajet"
					width={150}
					height={60}
					priority
					className={clsx(logoClassName, "hidden dark:block")}
				/>
			</Link>

			<div className="max-x-[450px] w-fit flex flex-row-reverse md:flex-row items-center space-x-8">
				{isMobile ? <MobileNav /> : <Navigation isMobile={false} />}
				<ThemeToggle />
			</div>
		</header>
	)
}
