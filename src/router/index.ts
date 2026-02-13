import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Layouts
import MainLayout from '@/layouts/MainLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

// Pages
import LoginPage from '@/pages/LoginPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import CreateAccountPage from '@/pages/CreateAccountPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/auth',
      component: AuthLayout,
      children: [
        {
          path: 'login',
          name: 'Login',
          component: LoginPage
        }
      ]
    },
    {
      path: '/',
      component: MainLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'Dashboard',
          component: DashboardPage
        },
        {
          path: 'create-account',
          name: 'CreateAccount',
          component: CreateAccountPage
        },
        {
          path: 'update-account/:id',
          name: 'UpdateAccount',
          component: CreateAccountPage
        }
      ]
    },
    {
      path: '/:catchAll(.*)*',
      redirect: '/'
    }
  ]
})

router.beforeEach((to, _, next) => {
  const authStore = useAuthStore()
  
  // If route requires auth and user is not authenticated
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!authStore.isAuthenticated()) {
      next({ name: 'Login' })
      return
    }
  }

  // If user is authenticated and tries to go to login
  if (to.name === 'Login' && authStore.isAuthenticated()) {
    next({ name: 'Dashboard' })
    return
  }

  next()
})

export default router
