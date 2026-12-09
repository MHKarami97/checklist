<script setup>
import { ref, watch, nextTick } from 'vue'

var props = defineProps({
  categories: { type: Array, required: true },
  activeId: { type: String, default: null }
})
defineEmits(['select'])

var listRef = ref(null)

// Keep the selected chip visible when the row is scrolled horizontally.
watch(
  () => props.activeId,
  async () => {
    await nextTick()
    listRef.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({
      block: 'nearest',
      inline: 'center',
      behavior: 'smooth'
    })
  }
)
</script>

<template>
  <div
    ref="listRef"
    role="tablist"
    aria-label="دسته‌بندی‌ها"
    class="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 snap-x"
  >
    <button
      v-for="category in categories"
      :key="category.id"
      type="button"
      role="tab"
      :aria-selected="activeId === category.id"
      class="snap-start shrink-0 min-h-[44px] flex items-center gap-2 rounded-full border px-3.5 text-sm whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
      :class="activeId === category.id
        ? 'border-brand-500 bg-brand-500 text-white font-medium shadow-sm'
        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'"
      @click="$emit('select', category.id)"
    >
      <span>{{ category.icon }}</span>
      <span>{{ category.name }}</span>
      <span
        class="text-xs tabular-nums rounded-full px-1.5 py-0.5"
        :class="activeId === category.id
          ? 'bg-white/25 text-white'
          : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300'"
      >
        {{ category.completedCount }}/{{ category.totalCount }}
      </span>
    </button>
  </div>
</template>
