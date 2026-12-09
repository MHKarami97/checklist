<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useChecklistStore, ALL_CATEGORIES_ID } from '../stores/checklistStore'
import { useConfirm } from '../composables/useConfirm'
import AppIcon from '../components/AppIcon.vue'
import CategoryCard from '../components/CategoryCard.vue'
import CategoryChips from '../components/CategoryChips.vue'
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

var activeTabId = computed(() =>
  store.isAllCategoriesView ? ALL_CATEGORIES_ID : store.activeCategory?.id ?? null
)

// "All" is a synthetic tab shaped like a category so cards and chips can render it unchanged.
var categoryTabs = computed(() => {
  var tpl = template.value
  var allTab = {
    id: ALL_CATEGORIES_ID,
    icon: '🗂️',
    name: 'همه',
    completedCount: tpl.completedItems,
    totalCount: tpl.totalItems,
    progressPercent: tpl.overallProgress
  }
  return [allTab, ...tpl.categories]
})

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

    <div class="hidden sm:grid grid-cols-2 lg:grid-cols-3 gap-3">
      <CategoryCard
        v-for="category in categoryTabs"
        :key="category.id"
        :category="category"
        :is-active="activeTabId === category.id"
        @select="store.selectCategory"
      />
    </div>

    <CategoryChips
      class="sm:hidden"
      :categories="categoryTabs"
      :active-id="activeTabId"
      @select="store.selectCategory"
    />

    <div v-if="store.isAllCategoriesView || store.activeCategory" class="space-y-4">
      <FilterSortBar />
      <VirtualItemList
        :items="store.visibleItems"
        :category-labels="store.isAllCategoriesView ? store.categoryLabelByItemId : {}"
        @toggle="store.toggleItem"
        @remove="store.removeItem"
      />
      <AddItemForm v-if="!store.isAllCategoriesView" @add="(title) => store.addItem(title)" />
      <p v-else class="text-xs text-slate-400 text-center">
        برای افزودن آیتم جدید، یک دسته‌بندی را انتخاب کنید.
      </p>
    </div>

    <section v-if="store.deletedItems.length" class="space-y-2" aria-labelledby="deleted-items-heading">
      <h2 id="deleted-items-heading" class="text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <AppIcon name="trash" :size="16" />
        <span>آیتم‌های حذف‌شده ({{ store.deletedItems.length }})</span>
      </h2>
      <ul class="space-y-2">
        <li
          v-for="item in store.deletedItems"
          :key="item.id"
          class="flex items-center gap-3 rounded-xl px-3 py-2.5 border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50"
        >
          <span class="flex-1 min-w-0 text-sm text-slate-400 line-through break-words">{{ item.title }}</span>
          <button
            type="button"
            class="min-h-[40px] px-3 rounded-lg border border-brand-300 text-brand-600 dark:text-brand-400 text-xs sm:text-sm font-medium hover:bg-brand-50 dark:hover:bg-brand-700/20 transition-colors flex items-center gap-1.5 shrink-0"
            @click="store.restoreItem(item.id)"
          >
            <AppIcon name="undo" :size="15" />
            <span>بازگردانی</span>
          </button>
        </li>
      </ul>
    </section>
  </section>

  <ConfirmDialog
    :is-open="isPending"
    :label="pendingLabel"
    @confirm="confirmAction"
    @cancel="cancelAction"
  />
</template>
