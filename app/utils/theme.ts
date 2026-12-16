export const THEME_STORAGE_KEY = "theme"

// Self-contained: serialized with toString() into the inline <head> script
export const applyInitialTheme = (storageKey: string) => {
	try {
		const stored = localStorage.getItem(storageKey)
		const isDark = stored
			? stored === "dark"
			: matchMedia("(prefers-color-scheme: dark)").matches
		document.documentElement.classList.toggle("dark", isDark)
	} catch {
		/* localStorage unavailable: keep the light theme */
	}
}

export const themeScript = `(${applyInitialTheme.toString()})(${JSON.stringify(THEME_STORAGE_KEY)})`
