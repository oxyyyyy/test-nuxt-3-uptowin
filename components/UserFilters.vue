<template>
  <div
    class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4"
  >
    <input
      :value="search"
      @input="$emit('update:search', ($event.target as HTMLInputElement | null)?.value || '')"
      placeholder="Search by name or email"
      class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
    />

    <div
      class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
    >
      <div class="flex items-center gap-2">
        <div class="text-xs font-medium text-slate-500 dark:text-slate-400">
          Role
        </div>
        <BaseSelect
          v-model="roleModel"
          :options="['admin', 'manager', 'user']"
          allLabel="All"
          class="min-w-36"
        />
      </div>

      <div class="flex items-center gap-2">
        <div class="text-xs font-medium text-slate-500 dark:text-slate-400">
          Per page
        </div>
        <BaseSelect
          :model-value="perPage"
          @update:model-value="$emit('update:perPage', Number($event))"
          :options="[10, 15, 20]"
          class="min-w-24"
          :showAll="false"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  search?: string;
  role?: string | null;
  perPage?: number;
}>();

const emit = defineEmits(["update:search", "update:role", "update:perPage"]);

const roleModel = computed<string>({
  get() {
    return props.role ?? ''
  },
  set(v) {
    emit('update:role', v ? v : null)
  },
})
</script>
