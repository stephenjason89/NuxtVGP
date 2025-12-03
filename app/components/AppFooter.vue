<template>
	<v-footer color="surface-variant" class="text-medium-emphasis">
		<v-container class="d-flex flex-wrap justify-space-between align-center" fluid>
			<div class="d-flex align-center ga-2">
				<v-icon icon="mdi-nuxt" />
				<span>Built with Nuxt 3 + Vuetify</span>
			</div>
			<div>&copy; {{ currentYear }} SpaceX Playground</div>
		</v-container>
	</v-footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

