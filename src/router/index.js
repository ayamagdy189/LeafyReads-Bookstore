import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue')
    },
    {
      path: '/books',
      name: 'books',
      component: () => import('@/views/BooksListView.vue')
    },
    {
      path: '/books/:id',
      name: 'book-detail',
      component: () => import('@/views/BookDetailView.vue'),
      props: true
    },
    {
      path: '/authors',
      name: 'authors',
      component: () => import('@/views/AuthorsListView.vue')
    },
    {
      path: '/authors/:id',
      name: 'author-detail',
      component: () => import('@/views/AuthorDetailView.vue'),
      props: true
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/admin/AdminDashboardView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/books',
      name: 'admin-books',
      component: () => import('@/views/admin/AdminBooksView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/books/new',
      name: 'admin-books-new',
      component: () => import('@/views/admin/BookFormView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/books/:id/edit',
      name: 'admin-books-edit',
      component: () => import('@/views/admin/BookFormView.vue'),
      props: true,
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/authors',
      name: 'admin-authors',
      component: () => import('@/views/admin/AdminAuthorsView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/authors/new',
      name: 'admin-authors-new',
      component: () => import('@/views/admin/AuthorFormView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/authors/:id/edit',
      name: 'admin-authors-edit',
      component: () => import('@/views/admin/AuthorFormView.vue'),
      props: true,
      meta: { requiresAuth: true, requiresAdmin: true }
    }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // If route requires guest (like login page) and user is already authenticated
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    // Redirect to home or admin based on role
    if (authStore.isAdmin) {
      next('/admin')
    } else {
      next('/')
    }
    return
  }

  // If route requires authentication
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      // Redirect to login if not authenticated
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }

    // If route requires admin role
    if (to.meta.requiresAdmin && !authStore.isAdmin) {
      // Redirect to home if not admin
      next('/')
      return
    }
  }

  next()
})

export default router



