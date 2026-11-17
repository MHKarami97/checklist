<script setup>
import { ref } from 'vue'
import { useChecklistStore } from '../stores/checklistStore'
import TemplateCard from '../components/TemplateCard.vue'
import AppIcon from '../components/AppIcon.vue'

var store = useChecklistStore()
var isCreating = ref(false)
var newTitle = ref('')

function createCustom() {
  if (!newTitle.value.trim()) return
  store.createCustomTemplate(newTitle.value.trim())
  newTitle.value = ''
  isCreating.value = false
}
</script>

<template>
  <section class="space-y-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h1 class="text-xl sm:text-2xl font-bold">چک‌لیست‌های من</h1>
        <p class="text-sm text-slate-400 mt-1">{{ store.templates.length }} چک‌لیست فعال</p>
      </div>

      <div>
        <button
          type="button"
          class="min-h-[44px] px-4 rounded-xl bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors flex items-center gap-1.5 shadow-sm"
          @click="isCreating = true"
        >
          <AppIcon name="plus" :size="18" />
          <span>چک‌لیست جدید</span>
        </button>
      </div>
    </div>

    <div v-if="isCreating" class="flex items-center gap-2 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-brand-200 dark:border-brand-900/60 shadow-sm animate-fade-in">
      <input
        v-model="newTitle"
        type="text"
        placeholder="عنوان چک‌لیست جدید..."
        class="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
        autofocus
        @keyup.enter="createCustom"
      />
      <button
        type="button"
        class="min-h-[44px] px-4 rounded-xl bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors flex items-center gap-1"
        @click="createCustom"
      >
        <AppIcon name="plus" :size="16" />
        <span>ساخت</span>
      </button>
      <button
        type="button"
        class="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-600 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        @click="isCreating = false"
      >
        لغو
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <TemplateCard v-for="tpl in store.templates" :key="tpl.id" :template="tpl" />
    </div>
  </section>
</template>
