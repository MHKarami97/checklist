<script setup>
import { computed } from 'vue'

var props = defineProps({
  isOpen: { type: Boolean, default: false },
  label: { type: String, default: '' },
  confirmText: { type: String, default: '' }
})
defineEmits(['confirm', 'cancel'])

var computedConfirmText = computed(() => {
  if (props.confirmText) return props.confirmText
  return props.label.includes('حذف') ? 'حذف شود' : 'تایید'
})
</script>

<template>
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-30 flex items-center justify-center bg-black/40 px-4"
    >
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-5 w-full max-w-sm shadow-xl">
        <p class="text-sm sm:text-base mb-4 leading-relaxed">{{ label }}</p>
        <div class="flex gap-3">
          <button
            type="button"
            class="flex-1 min-h-[44px] rounded-xl font-medium transition-colors"
            :class="label.includes('حذف') ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-brand-500 hover:bg-brand-600 text-white'"
            @click="$emit('confirm')"
          >
            {{ computedConfirmText }}
          </button>
          <button
            type="button"
            class="flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            @click="$emit('cancel')"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
