<script setup>
import AppIcon from './AppIcon.vue'

var currentYear = new Date().getFullYear()
</script>

<template>
  <footer
    class="border-t border-slate-200 dark:border-slate-800 mt-auto"
  >
    <div
      class="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-400"
    >
      <span>© {{ currentYear }} چک‌لیست هوشمند</span>

      <a
        href="https://mhkarami97.ir"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-slate-500 dark:text-slate-300 hover:text-brand-500 dark:hover:text-brand-400 transition-colors"
      >
        <span>ساخته شده توسط</span>
        <span class="font-medium underline underline-offset-4">mhkarami97.ir</span>
        <AppIcon name="external" :size="14" class="opacity-70" />
      </a>
    </div>
  </footer>
</template>
