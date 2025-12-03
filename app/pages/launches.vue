<template>
	<v-container>
		<header class="mb-6">
			<div class="d-flex justify-space-between align-center mb-2">
				<h2 class="d-flex align-center ga-2">
					<v-icon icon="mdi-rocket-launch" color="deep-purple" />
					SpaceX Launches
				</h2>
				<v-btn to="/favorites" color="pink" prepend-icon="mdi-heart" variant="elevated">
					Favorites
					<v-badge v-if="favoritesStore.favoriteCount > 0" color="white" :content="favoritesStore.favoriteCount" inline />
				</v-btn>
			</div>
			<p class="text-medium-emphasis">
				Data served directly from the public SpaceX GraphQL API via Apollo.
			</p>
		</header>

		<v-alert v-if="error" type="error" class="mb-4">
			Unable to load launches. Please try again.
		</v-alert>

		<section v-if="!pending" class="mb-4">
			<v-row class="align-center" dense>
				<v-col cols="12" md="4">
					<v-select
						v-model="selectedYear"
						:items="yearOptions"
						item-title="title"
						item-value="value"
						label="Filter by launch year"
						density="comfortable"
						clearable
						clear-icon="mdi-close"
						@click:clear="selectedYear = 'all'"
					/>
				</v-col>
				<v-col cols="12" md="4">
					<v-btn-toggle v-model="sortOrder" divided color="deep-purple">
						<v-btn value="asc">
							<v-icon start icon="mdi-arrow-up" />
							Oldest first
						</v-btn>
						<v-btn value="desc">
							<v-icon start icon="mdi-arrow-down" />
							Newest first
						</v-btn>
					</v-btn-toggle>
				</v-col>
				<v-col cols="12" md="4" class="text-md-end text-medium-emphasis">
					Showing {{ sortedLaunches.length }} launches
				</v-col>
			</v-row>
		</section>

		<v-skeleton-loader v-if="pending" type="table" class="rounded mb-6" :loading="pending" />

		<v-table v-else>
			<thead>
				<tr>
					<th class="text-left">Mission</th>
					<th class="text-left">Launch Date</th>
					<th class="text-left">Launch Site</th>
					<th class="text-left">Rocket</th>
					<th class="text-left">Details</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="launch in sortedLaunches" :key="launch.id">
					<td>{{ launch.missionName }}</td>
					<td>{{ launch.formattedDate }}</td>
					<td>{{ launch.launchSite }}</td>
					<td>
						<NuxtLink
							v-if="launch.rocketId"
							:to="`/rockets/${launch.rocketId}`"
							class="text-deep-purple text-decoration-none"
						>
							{{ launch.rocketName }}
						</NuxtLink>
						<span v-else>{{ launch.rocketName }}</span>
					</td>
					<td>
						<span v-if="launch.details">{{ launch.details }}</span>
						<v-chip v-else color="grey" size="small" variant="tonal">No details</v-chip>
					</td>
				</tr>
			</tbody>
		</v-table>
	</v-container>
</template>

<script setup lang="ts">
import { useLaunchFilter, type LaunchRow } from '../composables/useLaunchFilter'
import { useLaunchSort } from '../composables/useLaunchSort'

const favoritesStore = useFavorites()

const query = gql`
	query Launches {
		launches {
			id
			mission_name
			launch_date_utc
			launch_site {
				site_name_long
			}
			rocket {
				rocket_name
				rocket {
					id
				}
			}
			details
		}
	}
`

type LaunchesResponse = {
	launches: {
		id: string
		mission_name: string | null
		launch_date_utc: string | null
		launch_site: { site_name_long: string | null } | null
		rocket: { rocket_name: string | null; rocket: { id: string } | null } | null
		details: string | null
	}[]
}

const { data, pending, error } = useAsyncQuery<LaunchesResponse>(query)

const dateFormatter = new Intl.DateTimeFormat('en-US', {
	dateStyle: 'medium',
	timeStyle: 'short',
	timeZone: 'UTC',
})

const launches = computed<LaunchRow[]>(() =>
	(data.value?.launches ?? []).map((launch: LaunchesResponse['launches'][number]) => {
		const launchDate = launch.launch_date_utc ? new Date(launch.launch_date_utc) : null

		return {
			id: launch.id,
			missionName: launch.mission_name || 'Untitled mission',
			formattedDate: launchDate ? dateFormatter.format(launchDate) : '—',
			launchSite: launch.launch_site?.site_name_long || '—',
			rocketName: launch.rocket?.rocket_name || '—',
			rocketId: launch.rocket?.rocket?.id || null,
			details: launch.details,
			year: launchDate ? launchDate.getUTCFullYear() : null,
			timestamp: launchDate?.getTime() ?? null,
		}
	})
)

const { filteredLaunches, yearOptions, selectedYear } = useLaunchFilter(launches)
const { sortedLaunches, sortOrder } = useLaunchSort(filteredLaunches)

useHead({ title: 'SpaceX Launches' })
</script>

