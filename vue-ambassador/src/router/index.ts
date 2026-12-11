import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Register from '@/views/Register.vue'
import Login from '@/views/Login.vue'
import store from '@/store/index.ts'
import axios from 'axios'
import Profile from '@/views/Profile.vue'
import ProductsFrontend from '@/views/ProductsFrontend.vue'
import Stats from '@/views/Stats.vue'
import Rankings from '@/views/Rankings.vue'
import ProductsBackend from '@/views/ProductsBackend.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/register',
      name: 'register',
      component: Register,
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/guest',
      name: 'home-guest',
      component: HomeView,
    },
    {
      path: '/',
      name: 'home',
      component: HomeView,
      children: [
        { path: '/', name: 'products-frontend', component: ProductsFrontend },
        { path: '/backend', name: 'products-backend', component: ProductsBackend },
        { path: '/profile', name: 'profile', component: Profile},
        { path: '/stats', name: 'stats', component: Stats},
        { path: '/rankings', name: 'rankings', component: Rankings},
      ],
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth || store.state.user) {
    return true
  }

  if (!store.state.hasCheckedAuth && !store.state.user) {
    try {
      await store.dispatch('fetchAuthenticatedUser')
      return store.state.user ? true : { name: 'login' }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return { name: 'login' }
      }
  
      throw error
    }
  }
})

export default router
