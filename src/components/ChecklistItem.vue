<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  item: { type: Object, required: true },
  categoryLabel: { type: String, default: '' }
})
var emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <div
    class="group flex items-center gap-3 rounded-xl px-3 py-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 animate-fade-in hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
  >
    <button
      type="button"
      class="relative w-6 h-6 flex-shrink-0 rounded-md border-2 flex items-center justify-center transition-colors"
      :class="item.isChecked
        ? 'bg-brand-500 border-brand-500'
        : 'border-slate-300 dark:border-slate-600'"
      :aria-pressed="item.isChecked"
      @click="emit('toggle', item.id)"
    >
      <AppIcon
        v-if="item.isChecked"
        name="check"
        :size="14"
        :stroke-width="3"
        class="text-white animate-check-pop"
      />
    </button>

    <div class="flex-1 min-w-0 cursor-pointer" @click="emit('toggle', item.id)">
      <p
        class="text-sm sm:text-base transition-colors select-none"
        :class="item.isChecked ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'"
      >
        {{ item.title }}
      </p>
      <p v-if="item.note" class="text-xs text-slate-400 mt-0.5">{{ item.note }}</p>
      <p v-if="categoryLabel" class="text-xs text-brand-600 dark:text-brand-400 mt-0.5">{{ categoryLabel }}</p>
    </div>

    <button
      type="button"
      class="opacity-60 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 size-9 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 active:scale-90 transition-all"
      aria-label="حذف آیتم"
      title="حذف آیتم"
      @click="emit('remove', item.id)"
    >
      <AppIcon name="trash" :size="18" />
    </button>
  </div>
</template>
