<template>
	<v-container>
		<v-btn class="mb-4" prepend-icon="mdi-arrow-left" variant="text" @click="goBack">
			Back to Launches
		</v-btn>

		<v-skeleton-loader v-if="pending" type="article, list-item-two-line" class="rounded" />

		<v-alert v-else-if="error || !rocket" type="error">
			Unable to load this rocket. Please check the URL or try again later.
		</v-alert>

		<section v-else>
			<header class="mb-6">
				<div class="d-flex justify-space-between align-center mb-2">
					<h2 class="d-flex align-center ga-3">
						<v-icon icon="mdi-rocket" color="deep-purple" />
						{{ rocket.name }}
					</h2>
					<v-btn
						:color="isFavorited ? 'pink' : 'grey'"
						:variant="isFavorited ? 'elevated' : 'outlined'"
						:prepend-icon="isFavorited ? 'mdi-heart' : 'mdi-heart-outline'"
						@click="toggleFavorite"
					>
						{{ isFavorited ? 'Remove from Favorites' : 'Add to Favorites' }}
					</v-btn>
				</div>
				<p class="text-medium-emphasis">First flight: {{ rocket.firstFlight }}</p>
			</header>

			<v-row>
				<v-col cols="12" md="8">
					<v-card>
						<v-card-title>Description</v-card-title>
						<v-card-text>{{ rocket.description || 'No description available.' }}</v-card-text>
					</v-card>
				</v-col>
				<v-col cols="12" md="4">
					<v-card>
						<v-card-title>Key Facts</v-card-title>
						<v-card-text>
							<v-list density="comfortable">
								<v-list-item>
									<v-list-item-title>Height</v-list-item-title>
									<v-list-item-subtitle>{{ rocket.height }}</v-list-item-subtitle>
								</v-list-item>
								<v-list-item>
									<v-list-item-title>Diameter</v-list-item-title>
									<v-list-item-subtitle>{{ rocket.diameter }}</v-list-item-subtitle>
								</v-list-item>
								<v-list-item>
									<v-list-item-title>Mass</v-list-item-title>
									<v-list-item-subtitle>{{ rocket.mass }}</v-list-item-subtitle>
								</v-list-item>
								<v-list-item>
									<v-list-item-title>Stages</v-list-item-title>
									<v-list-item-subtitle>{{ rocket.stages }}</v-list-item-subtitle>
								</v-list-item>
							</v-list>
						</v-card-text>
					</v-card>
				</v-col>
			</v-row>
		</section>
	</v-container>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const favoritesStore = useFavorites()
const rocketId = computed(() => route.params.id as string)
const goBack = () => router.push('/launches')

const query = gql`
	query RocketById($id: ID!) {
		rocket(id: $id) {
			id
			name
			description
			first_flight
			height {
				meters
			}
			diameter {
				meters
			}
			mass {
				kg
			}
			stages
		}
	}
`

type RocketResponse = {
	rocket: {
		id: string
		name: string
		description: string | null
		first_flight: string | null
		height: { meters: number | null } | null
		diameter: { meters: number | null } | null
		mass: { kg: number | null } | null
		stages: number | null
	} | null
}

const variables = computed(() => ({ id: rocketId.value }))
const { data, pending, error } = useAsyncQuery<RocketResponse>(query, variables)

const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' })

const rocket = computed(() => {
	const raw = data.value?.rocket

	if (!raw) return null

	const firstFlight = raw.first_flight ? dateFormatter.format(new Date(raw.first_flight)) : '—'
	const height = raw.height?.meters ?? null
	const diameter = raw.diameter?.meters ?? null
	const mass = raw.mass?.kg ?? null
	const stages = raw.stages ?? '—'

	const formatMetric = (value: number | null, unit: string) =>
		value !== null ? `${numberFormatter.format(value)} ${unit}` : '—'

	return {
		id: raw.id,
		name: raw.name,
		description: raw.description,
		firstFlight,
		height: formatMetric(height, 'm'),
		diameter: formatMetric(diameter, 'm'),
		mass: formatMetric(mass, 'kg'),
		stages,
	}
})

const isFavorited = computed(() => rocket.value && favoritesStore.isFavorite(rocket.value.id))

function toggleFavorite() {
	if (rocket.value) {
		favoritesStore.toggleFavorite({
			id: rocket.value.id,
			name: rocket.value.name,
			description: rocket.value.description,
			firstFlight: rocket.value.firstFlight,
		})
	}
}

useHead(() => ({ title: rocket.value ? `${rocket.value.name} • Rocket` : 'Rocket Details' }))
</script>