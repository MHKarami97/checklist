<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useChecklistStore } from '../stores/checklistStore'
import { useConfirm } from '../composables/useConfirm'
import AppIcon from '../components/AppIcon.vue'
import CategoryCard from '../components/CategoryCard.vue'
import ProgressBar from '../components/ProgressBar.vue'
import FilterSortBar from '../components/FilterSortBar.vue'
import AddItemForm from '../components/AddItemForm.vue'
import VirtualItemList from '../components/VirtualItemList.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

var props = defineProps({ id: { type: String, required: true } })
var store = useChecklistStore()
var router = useRouter()
var { isPending, pendingLabel, requestConfirm, confirmAction, cancelAction } = useConfirm()

if (store.activeTemplateId !== props.id) {
  store.selectTemplate(props.id)
}

var template = computed(() => store.activeTemplate)

function handleRemoveItem(itemId) {
  requestConfirm('این آیتم حذف شود؟', () => store.removeItem(itemId))
}

function handleResetTemplate() {
  requestConfirm('همه تیک‌ها به حالت اولیه برگردند؟', () => store.resetActiveTemplate())
}

function handleDeleteTemplate() {
  requestConfirm('این چک‌لیست کامل حذف شود؟', () => {
    store.deleteTemplate(props.id)
    router.push('/')
  })
}
</script>

<template>
  <section v-if="template" class="space-y-6">
    <div class="flex items-start justify-between gap-3">
      <div class="flex items-start gap-3">
        <RouterLink
          to="/"
          class="size-10 mt-0.5 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors shrink-0"
          aria-label="بازگشت به فهرست چک‌لیست‌ها"
          title="بازگشت"
        >
          <AppIcon name="chevronRight" :size="20" />
        </RouterLink>

        <div>
          <h1 class="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <span>{{ template.icon }}</span>
            <span>{{ template.title }}</span>
          </h1>
          <p class="text-sm text-slate-400 mt-1">{{ template.description }}</p>
        </div>
      </div>

      <div class="flex items-center gap-2 flex-shrink-0">
        <button
          type="button"
          class="min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-600 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5"
          @click="handleResetTemplate"
        >
          <AppIcon name="refresh" :size="15" />
          <span>ریست</span>
        </button>

        <button
          v-if="template.isCustom"
          type="button"
          class="min-h-[40px] px-3 rounded-xl border border-red-300 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5"
          @click="handleDeleteTemplate"
        >
          <AppIcon name="trash" :size="15" />
          <span>حذف</span>
        </button>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
      <div class="flex items-center justify-between mb-2 text-sm">
        <span>پیشرفت کلی</span>
        <span class="font-semibold">{{ template.overallProgress }}%</span>
      </div>
      <ProgressBar :percent="template.overallProgress" />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <CategoryCard
        v-for="category in template.categories"
        :key="category.id"
        :category="category"
        :is-active="store.activeCategoryId === category.id"
        @select="store.selectCategory"
      />
    </div>

    <div v-if="store.activeCategory" class="space-y-4">
      <FilterSortBar />
      <VirtualItemList
        :items="store.visibleItems"
        @toggle="store.toggleItem"
        @remove="handleRemoveItem"
      />
      <AddItemForm @add="(title) => store.addItem(title)" />
    </div>
  </section>

  <ConfirmDialog
    :is-open="isPending"
    :label="pendingLabel"
    @confirm="confirmAction"
    @cancel="cancelAction"
  />
</template>
