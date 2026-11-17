<script setup>
import { useChecklistStore } from '../stores/checklistStore'
import AppIcon from './AppIcon.vue'

var store = useChecklistStore()

var filterOptions = [
  { key: 'all', label: 'همه' },
  { key: 'pending', label: 'باقی‌مانده' },
  { key: 'completed', label: 'انجام‌شده' }
]

var sortOptions = [
  { key: 'default', label: 'پیش‌فرض' },
  { key: 'alphabetical', label: 'الفبایی' },
  { key: 'newest', label: 'جدیدترین' }
]
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
    <div class="relative w-full sm:w-60">
      <AppIcon
        name="search"
        :size="16"
        class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
      <input
        :value="store.searchQuery"
        type="search"
        placeholder="جستجو در آیتم‌ها..."
        class="min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pr-9 pl-4 text-sm w-full focus:outline-none focus:ring-2 focus:ring-brand-400 transition-colors"
        @input="store.setSearchQuery($event.target.value)"
      />
    </div>

    <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
      <button
        v-for="option in filterOptions"
        :key="option.key"
        type="button"
        class="min-h-[36px] px-3.5 rounded-full text-xs sm:text-sm whitespace-nowrap transition-colors"
        :class="store.filterKey === option.key
          ? 'bg-brand-500 text-white font-medium shadow-sm'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'"
        @click="store.setFilter(option.key)"
      >
        {{ option.label }}
      </button>

      <select
        :value="store.sortKey"
        class="min-h-[36px] rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm px-3 border-0 focus:ring-2 focus:ring-brand-400"
        @change="store.setSort($event.target.value)"
      >
        <option v-for="opt in sortOptions" :key="opt.key" :value="opt.key">{{ opt.label }}</option>
      </select>
    </div>
  </div>
</template>
