import { createRouter, createWebHistory } from 'vue-router'

var HomeView = () => import('../views/HomeView.vue')
var ChecklistDetailView = () => import('../views/ChecklistDetailView.vue')
var SettingsView = () => import('../views/SettingsView.vue')

var routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/checklist/:id', name: 'checklist-detail', component: ChecklistDetailView, props: true },
  { path: '/settings', name: 'settings', component: SettingsView }
]

var router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
