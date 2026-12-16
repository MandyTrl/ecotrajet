export type Coords = { lat: number; lon: number }

// Rejette avec une GeolocationPositionError (code 1 refus, 2 indisponible, 3 délai) ou une Error si non supportée
export const fetchUserLocation = (): Promise<Coords> =>
	new Promise((resolve, reject) => {
		if (!("geolocation" in navigator))
			return reject(new Error("Geolocation is not supported by this browser"))

		navigator.geolocation.getCurrentPosition(
			({ coords }) => resolve({ lat: coords.latitude, lon: coords.longitude }),
			reject,
			// Précision « ville » suffisante pour un bilan carbone : pas de GPS, et position de < 5 min réutilisée
			{ timeout: 10_000, maximumAge: 300_000 }
		)
	})
