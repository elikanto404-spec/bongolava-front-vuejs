import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/', component: HomeView },
  { path: '/jobs', component: () => import('../views/JobsView.vue') },
  { path: '/jobs/:id', component: () => import('../views/JobDetailView.vue') },
  { path: '/profils', component: () => import('../views/ProfilsView.vue') },
  { path: '/profils/:id', component: () => import('../views/ProfilDetailView.vue') },
  { path: '/evenements', component: () => import('../views/EventsView.vue') },
  { path: '/evenements/:id', component: () => import('../views/EventDetailView.vue') },
  { path: '/contact', component: () => import('../views/ContactView.vue') },
  { path: '/faq', component: () => import('../views/FAQView.vue') },
  { path: '/mentions-legales', component: () => import('../views/MentionsLegalesView.vue') },
  { path: '/login', component: () => import('../views/LoginView.vue') },
  { path: '/register', component: () => import('../views/RegisterView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router