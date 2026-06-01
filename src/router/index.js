import { createRouter, createWebHistory } from 'vue-router'
import CurrencyView from '../views/CurrencyView.vue'

const routes = [
  {
    path: '/',
    name: 'options',
    component: CurrencyView
  },
  {
    path: '/composition',
    name: 'composition',
    component: () => import('../views/CurrencyCompositionView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
