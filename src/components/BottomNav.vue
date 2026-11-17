<script setup>
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'

var route = useRoute()

function isHomeActive() {
  return route.path === '/' || route.name === 'home' || route.name === 'checklist-detail'
}

function isSettingsActive() {
  return route.path === '/settings' || route.name === 'settings'
}
</script>

<template>
  <nav
    aria-label="منوی اصلی"
    class="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
  >
    <ul
      class="pointer-events-auto mx-auto grid max-w-xs grid-cols-2 rounded-3xl bg-white/90 p-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/80 backdrop-blur-xl dark:bg-slate-900/90 dark:ring-slate-700/60"
    >
      <li>
        <RouterLink
          to="/"
          class="group flex flex-col items-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] transition-colors"
          :class="isHomeActive() ? 'font-semibold text-brand-600 dark:text-brand-300' : 'text-slate-500 dark:text-slate-400'"
          :aria-current="isHomeActive() ? 'page' : undefined"
        >
          <span
            class="relative flex h-8 w-14 items-center justify-center rounded-full transition-all duration-200"
            :class="isHomeActive()
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
              : 'group-active:scale-90'"
          >
            <AppIcon name="home" :size="20" />
          </span>
          <span class="truncate">چک‌لیست‌ها</span>
        </RouterLink>
      </li>

      <li>
        <RouterLink
          to="/settings"
          class="group flex flex-col items-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] transition-colors"
          :class="isSettingsActive() ? 'font-semibold text-brand-600 dark:text-brand-300' : 'text-slate-500 dark:text-slate-400'"
          :aria-current="isSettingsActive() ? 'page' : undefined"
        >
          <span
            class="relative flex h-8 w-14 items-center justify-center rounded-full transition-all duration-200"
            :class="isSettingsActive()
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
              : 'group-active:scale-90'"
          >
            <AppIcon name="sliders" :size="20" />
          </span>
          <span class="truncate">تنظیمات</span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
