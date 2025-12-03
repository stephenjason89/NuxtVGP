export interface FavoriteRocket {
	id: string
	name: string
	description: string | null
	firstFlight: string
}

export const useFavorites = defineStore('favorites', () => {
	const favorites = ref<FavoriteRocket[]>([])

	// Load from localStorage on initialization
	if (import.meta.client) {
		const stored = localStorage.getItem('favorites')
		if (stored) {
			try {
				favorites.value = JSON.parse(stored)
			} catch (e) {
				console.error('Failed to parse favorites from localStorage:', e)
			}
		}
	}

	// Getters
	const favoriteIds = computed(() => favorites.value.map((rocket) => rocket.id))
	const favoriteCount = computed(() => favorites.value.length)
	const isFavorite = computed(() => (rocketId: string) => favorites.value.some((rocket) => rocket.id === rocketId))

	// Actions
	function addFavorite(rocket: FavoriteRocket) {
		if (!favorites.value.some((fav) => fav.id === rocket.id)) {
			favorites.value.push(rocket)
			saveFavorites()
		}
	}

	function removeFavorite(rocketId: string) {
		const index = favorites.value.findIndex((rocket) => rocket.id === rocketId)
		if (index !== -1) {
			favorites.value.splice(index, 1)
			saveFavorites()
		}
	}

	function toggleFavorite(rocket: FavoriteRocket) {
		if (isFavorite.value(rocket.id)) {
			removeFavorite(rocket.id)
		} else {
			addFavorite(rocket)
		}
	}

	function clearAllFavorites() {
		favorites.value = []
		saveFavorites()
	}

	function saveFavorites() {
		if (import.meta.client) {
			localStorage.setItem('favorites', JSON.stringify(favorites.value))
		}
	}

	return {
		favorites,
		favoriteIds,
		favoriteCount,
		isFavorite,
		addFavorite,
		removeFavorite,
		toggleFavorite,
		clearAllFavorites,
	}
})
