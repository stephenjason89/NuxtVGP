<template>
	<v-container>
		<header class="mb-6">
			<div class="d-flex justify-space-between align-center mb-2">
				<h2 class="d-flex align-center ga-2">
					<v-icon icon="mdi-heart" color="pink" />
					Favorite Rockets
				</h2>
				<div class="d-flex ga-2">
					<v-btn to="/launches" prepend-icon="mdi-arrow-left" variant="text">
						Back to Launches
					</v-btn>
					<v-btn
						v-if="favoritesStore.favoriteCount > 0"
						color="error"
						prepend-icon="mdi-delete"
						variant="outlined"
						@click="confirmDialog = true"
					>
						Clear All
					</v-btn>
				</div>
			</div>
			<p class="text-medium-emphasis">
				{{ favoritesStore.favoriteCount > 0
					? `You have ${favoritesStore.favoriteCount} favorite rocket${favoritesStore.favoriteCount > 1 ? 's' : ''}`
					: 'No favorite rockets yet' }}
			</p>
		</header>

		<v-alert v-if="favoritesStore.favoriteCount === 0" type="info" variant="tonal" class="mb-4">
			<div class="d-flex flex-column ga-2">
				<strong>Your favorites list is empty</strong>
				<p class="text-body-2 mb-0">
					Browse the launches page and click on rocket names to view details. Then add rockets to your favorites!
				</p>
			</div>
		</v-alert>

		<v-row v-else>
			<v-col v-for="rocket in favoritesStore.favorites" :key="rocket.id" cols="12" md="6" lg="4">
				<v-card>
					<v-card-title class="d-flex align-center ga-2">
						<v-icon icon="mdi-rocket" color="deep-purple" />
						{{ rocket.name }}
					</v-card-title>
					<v-card-subtitle>First flight: {{ rocket.firstFlight }}</v-card-subtitle>
					<v-card-text>
						<p v-if="rocket.description" class="text-body-2">{{ rocket.description }}</p>
						<p v-else class="text-medium-emphasis text-body-2">No description available.</p>
					</v-card-text>
					<v-card-actions>
						<v-btn
							:to="`/rockets/${rocket.id}`"
							color="deep-purple"
							variant="text"
							prepend-icon="mdi-arrow-right"
						>
							View Details
						</v-btn>
						<v-spacer />
						<v-btn
							color="pink"
							icon="mdi-heart-remove"
							variant="text"
							@click="favoritesStore.removeFavorite(rocket.id)"
						/>
					</v-card-actions>
				</v-card>
			</v-col>
		</v-row>

		<!-- Confirmation Dialog for Clear All -->
		<v-dialog v-model="confirmDialog" max-width="500">
			<v-card>
				<v-card-title class="text-h5">Clear All Favorites?</v-card-title>
				<v-card-text>
					Are you sure you want to remove all {{ favoritesStore.favoriteCount }} rocket{{ favoritesStore.favoriteCount > 1 ? 's' : '' }} from your favorites? This action cannot be undone.
				</v-card-text>
				<v-card-actions>
					<v-spacer />
					<v-btn variant="text" @click="confirmDialog = false">
						Cancel
					</v-btn>
					<v-btn color="error" variant="elevated" @click="clearAllFavorites">
						Clear All
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</v-container>
</template>

<script setup lang="ts">
const favoritesStore = useFavorites()
const confirmDialog = ref(false)

function clearAllFavorites() {
	favoritesStore.clearAllFavorites()
	confirmDialog.value = false
}

useHead({ title: 'Favorite Rockets' })
</script>
