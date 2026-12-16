"use client"
import { useLayoutEffect } from "react"
import { Moon, Sun } from "lucide-react"
import { applyInitialTheme, THEME_STORAGE_KEY } from "@/app/utils/theme"

const toggleTheme = () => {
	const isDark = document.documentElement.classList.toggle("dark")
	localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light")
}

const ThemeToggle = () => {
	// Re-applies the theme after React's dev Strict Mode remount resets <html> (no-op in prod)
	useLayoutEffect(() => applyInitialTheme(THEME_STORAGE_KEY), [])

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label="Basculer entre le thème clair et le thème sombre"
			className="group grid place-items-center p-2 rounded-full bg-gray-200 text-forest ring-mint/40 transition-all duration-300 ease-out hover:bg-mint hover:ring-4 active:scale-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/60 dark:bg-emerald-100/80 dark:hover:bg-mint dark:ring-mint/30 motion-reduce:transition-none">
			{/* Both icons share one grid cell: rotate + scale cross-fade on theme switch */}
			<Moon
				size={18}
				strokeWidth={2}
				className="col-start-1 row-start-1 transition-all duration-500 ease-out group-hover:-rotate-20 dark:rotate-90 dark:scale-0 dark:opacity-0 motion-reduce:transition-none"
			/>
			<Sun
				size={18}
				strokeWidth={2}
				className="col-start-1 row-start-1 -rotate-90 scale-0 opacity-0 transition-all duration-500 ease-out dark:rotate-0 dark:scale-100 dark:opacity-100 dark:group-hover:rotate-90 motion-reduce:transition-none"
			/>
		</button>
	)
}

export default ThemeToggle
