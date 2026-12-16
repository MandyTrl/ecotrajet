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
			className="w-fit h-fit p-2 rounded-full border border-transparent bg-gray-200 text-forest hover:border-surface dark:bg-emerald-100/80 ease-in-out duration-300 transition-all">
			<Moon size={18} strokeWidth={2} className="dark:hidden" />
			<Sun size={18} strokeWidth={2} className="hidden dark:block" />
		</button>
	)
}

export default ThemeToggle
