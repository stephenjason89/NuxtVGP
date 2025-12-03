import type { ComputedRef } from 'vue'
import type { LaunchRow } from './useLaunchFilter'

export type SortOrder = 'asc' | 'desc'

export const useLaunchSort = (launches: ComputedRef<LaunchRow[]>) => {
	const sortOrder = ref<SortOrder>('desc')

	const sortedLaunches = computed(() => {
		return [...launches.value].sort((a, b) => {
			const diff = (a.timestamp ?? 0) - (b.timestamp ?? 0)
			return sortOrder.value === 'asc' ? diff : -diff
		})
	})

	return {
		sortOrder,
		sortedLaunches,
	}
}

