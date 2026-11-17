<script setup>
import { useRegisterSW } from 'virtual:pwa-register/vue'
import AppIcon from './AppIcon.vue'

const {
  needRefresh,
  updateServiceWorker,
} = useRegisterSW({
  onRegisteredSW(swUrl, registration) {
    registration && setInterval(() => {
      registration.update()
    }, 60 * 1000)
  },
})

function reload() {
  updateServiceWorker(true)
}
</script>

<template>
  <Transition name="fade">
    <div
      v-if="needRefresh"
      class="fixed bottom-24 sm:bottom-6 inset-x-0 z-40 flex justify-center px-4"
    >
      <div
        class="bg-slate-900/95 dark:bg-slate-800/95 backdrop-blur text-white rounded-2xl shadow-2xl ring-1 ring-white/10 px-4 py-3 flex items-center gap-3 max-w-sm w-full"
      >
        <AppIcon name="sparkle" :size="20" class="text-amber-400 shrink-0" />
        <span class="text-sm flex-1">نسخه جدید برنامه آماده است</span>
        <button
          type="button"
          class="min-h-[40px] px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-sm font-medium transition-colors"
          @click="reload"
        >
          به‌روزرسانی
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
