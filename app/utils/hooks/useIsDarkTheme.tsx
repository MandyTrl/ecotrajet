import { useSyncExternalStore } from "react"

export const isDarkThemeActive = () =>
	document.documentElement.classList.contains("dark")

// The theme lives on <html class="dark">: watch that class as an external store
const subscribe = (onChange: () => void) => {
	const observer = new MutationObserver(onChange)
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class"],
	})
	return () => observer.disconnect()
}

export const useIsDarkTheme = () =>
	useSyncExternalStore(subscribe, isDarkThemeActive, () => false)
