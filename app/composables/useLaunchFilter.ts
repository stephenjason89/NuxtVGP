import type { ComputedRef } from 'vue'

export type LaunchRow = {
	id: string
	missionName: string
	formattedDate: string
	launchSite: string
	rocketName: string
	rocketId: string | null
	details: string | null
	year: number | null
	timestamp: number | null
}

export const useLaunchFilter = (launches: ComputedRef<LaunchRow[]>) => {
	const selectedYear = ref<number | 'all'>('all')

	const yearOptions = computed(() => {
		const years = Array.from(
			new Set(
				launches.value
					.map((launch) => launch.year)
					.filter((year): year is number => typeof year === 'number')
			)
		).sort((a, b) => b - a)

		return [
			{ title: 'All years', value: 'all' as const },
			...years.map((year) => ({ title: String(year), value: year })),
		]
	})

	const filteredLaunches = computed(() => {
		const year = selectedYear.value
		return launches.value.filter((launch) => (year === 'all' ? true : launch.year === year))
	})

	return {
		yearOptions,
		selectedYear,
		filteredLaunches,
	}
}

