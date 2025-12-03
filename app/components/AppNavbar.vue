<template>
	<v-app-bar color="surface" elevation="1">
		<v-container class="d-flex justify-space-between align-center" fluid>
			<NuxtLink class="d-flex align-center text-decoration-none" to="/">
				<v-icon color="deep-purple" class="me-2" icon="mdi-rocket-launch" />
				<span class="text-subtitle-1 font-weight-medium text-primary">SpaceX Info</span>
			</NuxtLink>

			<nav class="d-flex ga-2">
				<v-btn to="/" variant="text">
					<v-icon icon="mdi-home" start />
					Home
				</v-btn>
				<v-btn to="/launches" variant="text">
					<v-icon icon="mdi-rocket" start />
					Launches
				</v-btn>
				<v-menu>
					<template v-slot:activator="{ props }">
						<v-btn v-bind="props" variant="text">
							<v-icon icon="mdi-rocket-launch" start />
							Rockets
							<v-icon icon="mdi-chevron-down" end />
						</v-btn>
					</template>
					<v-list v-if="!pending && rockets.length > 0">
						<v-list-item
							v-for="rocket in rockets"
							:key="rocket.id"
							:to="`/rockets/${rocket.id}`"
							:title="rocket.name"
						>
							<template v-slot:prepend>
								<v-icon icon="mdi-rocket" />
							</template>
						</v-list-item>
					</v-list>
					<v-list v-else-if="pending">
						<v-list-item>
							<v-progress-circular indeterminate size="20" />
							<span class="ml-2">Loading rockets...</span>
						</v-list-item>
					</v-list>
					<v-list v-else>
						<v-list-item title="No rockets available" />
					</v-list>
				</v-menu>
			</nav>
		</v-container>
	</v-app-bar>
</template>

<script setup lang="ts">
type Rocket = {
  id: string
  name: string
  active: boolean
}

const query = gql`
  query Rockets {
    rockets {
      id
      name
      active
    }
  }
`

type RocketsResponse = { rockets: Rocket[] }

const { data, pending } = useAsyncQuery<RocketsResponse>(query)

const rockets = computed<Rocket[]>(() => {
  // make sure TS treats the incoming value as Rocket[]
  const list = (data.value?.rockets ?? []) as Rocket[]
  // non-destructive sort (optional) — clone before sorting
  return [...list].sort((a, b) => a.name.localeCompare(b.name))
})
</script>
