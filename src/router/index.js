import { createRouter, createWebHistory } from 'vue-router'

var SITE_ORIGIN = 'https://checklist.mhkarami97.ir'
var DEFAULT_TITLE = 'چک‌لیست هوشمند | مدیریت چک‌لیست‌های سفر، کار و زندگی روزمره'
var DEFAULT_DESC = 'چک‌لیست هوشمند؛ مدیریت ۳۶ چک‌لیست آماده برای سفر، اسباب‌کشی، خودرو، پروژه نرم‌افزاری و کارهای روزمره با دسته‌بندی، جستجو، خروجی JSON و کارکرد آفلاین.'

var HomeView = () => import('../views/HomeView.vue')
var ChecklistDetailView = () => import('../views/ChecklistDetailView.vue')
var SettingsView = () => import('../views/SettingsView.vue')

var routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: DEFAULT_TITLE, description: DEFAULT_DESC } },
  { path: '/checklist/:id', name: 'checklist-detail', component: ChecklistDetailView, props: true, meta: { title: 'جزئیات چک‌لیست | چک‌لیست هوشمند', description: 'مدیریت آیتم‌ها، جستجو، فیلتر و پیگیری پیشرفت چک‌لیست.' } },
  { path: '/settings', name: 'settings', component: SettingsView, meta: { title: 'تنظیمات و پشتیبان‌گیری | چک‌لیست هوشمند', description: 'مدیریت داده‌ها، خروجی و ورودی JSON و تنظیمات ظاهر در چک‌لیست هوشمند.', robots: 'noindex, follow' } }
]

function setMetaAttr(selector, attr, value) {
  var el = document.querySelector(selector)
  if (el && value) el.setAttribute(attr, value)
}

var router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  if (typeof document === 'undefined') return
  var title = to.meta?.title || DEFAULT_TITLE
  var desc = to.meta?.description || DEFAULT_DESC
  var canonicalUrl = `${SITE_ORIGIN}${to.path === '/' ? '/' : to.path}`
  document.title = title
  setMetaAttr('meta[name="description"]', 'content', desc)
  setMetaAttr('meta[name="robots"]', 'content', to.meta?.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
  setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl)
  setMetaAttr('meta[property="og:title"]', 'content', title)
  setMetaAttr('meta[property="og:description"]', 'content', desc)
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl)
  setMetaAttr('meta[name="twitter:title"]', 'content', title)
  setMetaAttr('meta[name="twitter:description"]', 'content', desc)
})

export default router
