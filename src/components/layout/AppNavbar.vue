<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary modern-navbar">
    <div class="container">
      <router-link class="navbar-brand" to="/">
        <span class="brand-icon"><img src="../../assets/logo.png" class="w" alt="logo"></span>
        <span class="brand-text">Leafy Reads</span>
      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/">
              <i class="bi bi-house-door me-1" style="font-size: 0.95rem;"></i>Home
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/about">
              <i class="bi bi-info-circle me-1" style="font-size: 0.95rem;"></i>About
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/books">
              <i class="bi bi-book me-1" style="font-size: 0.95rem;"></i>Books
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/authors">
              <i class="bi bi-people me-1" style="font-size: 0.95rem;"></i>Authors
            </router-link>
          </li>
          <li v-if="authStore.isAuthenticated && authStore.isAdmin" class="nav-item">
            <router-link class="nav-link" to="/admin">
              <i class="bi bi-speedometer2 me-1" style="font-size: 0.95rem;"></i>Admin
            </router-link>
          </li>
        </ul>
        <ul class="navbar-nav">
          <li v-if="!authStore.isAuthenticated" class="nav-item">
            <router-link class="nav-link" to="/login">
              <i class="bi bi-box-arrow-in-right me-1" style="font-size: 1rem;"></i>Login
            </router-link>
          </li>
          <li v-else class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="userDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-person-circle-fill me-1" style="font-size: 1.1rem;"></i>
              {{ authStore.user?.name || authStore.user?.username }}
              <span v-if="authStore.isAdmin" class="badge bg-warning text-dark ms-2">Admin</span>
              <span v-else class="badge bg-info ms-2">Customer</span>
            </a>
            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
              <li>
                <a class="dropdown-item" href="#" @click.prevent="handleLogout">
                  <i class="bi bi-box-arrow-right me-2" style="font-size: 1rem;"></i>Logout
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const authStore = useAuthStore()
const { showToast } = useToast()

const handleLogout = () => {
  authStore.logout()
  showToast('Logged out successfully', 'success')
  router.push('/')
}
</script>

<style scoped>
.modern-navbar {
  box-shadow: 0 4px 20px rgba(160, 137, 99, 0.2);
  backdrop-filter: blur(10px);
  padding: 0.6rem 0;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.75rem;
  transition: transform 0.3s ease;
}

.navbar-brand:hover {
  transform: scale(1.05);
}

.brand-icon {
  font-size: 2rem;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.brand-text {
  font-weight: 700;
  letter-spacing: -0.5px;
}

.navbar-nav .nav-link {
  position: relative;
  padding: 0.5rem 1rem !important;
  margin: 0 0.25rem;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.navbar-nav .nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: rgba(255, 255, 255, 0.9);
  transition: width 0.3s ease;
}

.navbar-nav .nav-link:hover::after {
  width: 80%;
}

.dropdown-toggle::after {
  margin-left: 0.5rem;
}

.badge {
  font-size: 0.65rem;
  padding: 0.35rem 0.6rem;
  border-radius: 12px;
  font-weight: 600;
}
</style>



