<template>
  <select
    v-model="model"
    v-bind="$attrs"
    class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
  >
    <option v-if="showAll" :value="allValue">{{ allLabel }}</option>
    <option
      v-for="option in options"
      :key="option"
      :value="option"
    >
      {{ option }}
    </option>
  </select>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    options: Array<string | number>
    showAll?: boolean
    allLabel?: string
    allValue?: string | number | null
  }>(),
  {
    showAll: true,
    allLabel: 'All',
    allValue: '',
  }
)

const model = defineModel<string | number | null>()
</script>
