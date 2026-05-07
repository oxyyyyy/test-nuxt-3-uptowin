<template>
  <div class="min-h-dvh">
    <div class="mx-auto max-w-5xl p-4 sm:p-6">
      <div class="mb-4 flex items-center justify-between gap-3">
        <div>
          <div class="text-xs font-medium text-slate-500 dark:text-slate-400">
            Users table
          </div>
          <div class="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Directory
          </div>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm hover:bg-slate-50 active:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800/60"
          @click="toggleTheme"
        >
          <span class="h-2 w-2 rounded-full bg-emerald-500" />
          {{ theme === 'dark' ? 'Dark' : 'Light' }}
        </button>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <UserFilters
          :search="search"
          :role="role"
          :perPage="perPage"
          @update:search="search = $event"
          @update:role="role = $event"
          @update:perPage="perPage = $event"
        />

        <UserTable
          :users="paginatedUsers"
          :sortBy="sortBy"
          :sortDirection="sortDirection"
          @sort="onSort"
        />

        <div class="mt-4 flex items-center justify-between gap-3">
          <div class="text-sm text-slate-600 dark:text-slate-300">
            Page <span class="font-medium text-slate-900 dark:text-slate-50">{{ page }}</span>
            of <span class="font-medium text-slate-900 dark:text-slate-50">{{ totalPages }}</span>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
              @click="page--"
              :disabled="page === 1"
            >
              Prev
            </button>

            <button
              type="button"
              class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
              @click="page++"
              :disabled="page === totalPages"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { users } from '~/data/users'
import { useUsersTable } from '~/composables/useUsersTable'

const theme = ref<'light' | 'dark'>('light')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

onMounted(() => {
  const saved = process.client ? localStorage.getItem('theme') : null
  theme.value = saved === 'dark' ? 'dark' : 'light'
})

useHead(() => ({
  htmlAttrs: {
    class: theme.value === 'dark' ? 'dark' : '',
  },
}))

watch(theme, (next) => {
  if (!process.client) return
  localStorage.setItem('theme', next)
})

const {
  search,
  role,
  sortBy,
  sortDirection,
  page,
  perPage,
  paginatedUsers,
  totalPages,
} = useUsersTable(users)

function onSort(field) {
  if (sortBy.value === field) {
    sortDirection.value =
      sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortBy.value = field
    sortDirection.value = 'asc'
  }
}
</script>
