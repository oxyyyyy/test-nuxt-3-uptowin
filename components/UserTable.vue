<template>
  <div class="max-h-[420px] overflow-auto rounded-2xl border border-slate-200 dark:border-slate-800">
    <table class="w-full border-collapse text-left text-sm">
      <thead class="sticky top-0 z-10 bg-white/90 backdrop-blur dark:bg-slate-900/90">
        <tr class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <th class="px-3 py-3">Name</th>
          <th class="px-3 py-3">Email</th>

          <th
            class="cursor-pointer select-none px-3 py-3 hover:text-slate-700 dark:hover:text-slate-200"
            @click="$emit('sort', 'age')"
          >
            <span class="inline-flex items-center gap-1">
              Age
              <span v-if="sortBy === 'age'" class="text-[10px] opacity-80">
                {{ sortDirection === 'asc' ? '↑' : '↓' }}
              </span>
            </span>
          </th>

          <th class="px-3 py-3">Role</th>

          <th
            class="cursor-pointer select-none px-3 py-3 hover:text-slate-700 dark:hover:text-slate-200"
            @click="$emit('sort', 'createdAt')"
          >
            <span class="inline-flex items-center gap-1">
              Created
              <span v-if="sortBy === 'createdAt'" class="text-[10px] opacity-80">
                {{ sortDirection === 'asc' ? '↑' : '↓' }}
              </span>
            </span>
          </th>
        </tr>
      </thead>

      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
        <tr
          v-for="user in users"
          :key="user.id"
          class="text-slate-900 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-950/40"
        >
          <td class="px-3 py-3 font-medium">{{ user.name }}</td>
          <td class="px-3 py-3 text-slate-600 dark:text-slate-300">{{ user.email }}</td>
          <td class="px-3 py-3">{{ user.age }}</td>
          <td class="px-3 py-3">
            <span class="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {{ user.role }}
            </span>
          </td>
          <td class="px-3 py-3 text-slate-600 dark:text-slate-300">
            {{ formatDateDDMMYYYY(user.createdAt) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
function formatDateDDMMYYYY(input) {
  const d = new Date(input)
  if (Number.isNaN(d.getTime())) return ''
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = String(d.getFullYear())
  return `${dd}/${mm}/${yyyy}`
}

defineProps({
  users: {
    type: Array,
    required: true,
  },
  sortBy: {
    type: String,
    default: null,
  },
  sortDirection: {
    type: String,
    default: 'asc',
  },
})

defineEmits(['sort'])
</script>
