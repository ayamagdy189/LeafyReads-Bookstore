<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-6 col-lg-4">
        <div class="card shadow mt-5">
          <div class="card-body p-4">
            <h2 class="card-title text-center mb-4">Login</h2>
            
            <div v-if="error" class="alert alert-danger" role="alert">
              {{ error }}
            </div>

            <form @submit.prevent="handleLogin">
              <div class="mb-3">
                <label for="username" class="form-label">Username</label>
                <input
                  type="text"
                  class="form-control"
                  id="username"
                  v-model="username"
                  required
                  autocomplete="username"
                  placeholder="Enter your username"
                />
              </div>

              <div class="mb-3">
                <label for="password" class="form-label">Password</label>
                <input
                  type="password"
                  class="form-control"
                  id="password"
                  v-model="password"
                  required
                  autocomplete="current-password"
                  placeholder="Enter your password"
                />
              </div>

              <button
                type="submit"
                class="btn btn-primary w-100"
                :disabled="loading"
              >
                <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                {{ loading ? 'Logging in...' : 'Login' }}
              </button>
            </form>

            <div class="mt-4 text-center">
              <small class="text-muted">
                <strong>Demo Accounts:</strong><br>
                Admin: admin / admin123<br>
                Customer: customer / customer123
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const { showToast } = useToast()

const username = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const validateLogin = () => {
  const errors = []
  
  if (!username.value || username.value.trim().length === 0) {
    errors.push('Username is required')
  } else if (username.value.trim().length < 3) {
    errors.push('Username must be at least 3 characters')
  }
  
  if (!password.value || password.value.length === 0) {
    errors.push('Password is required')
  } else if (password.value.length < 6) {
    errors.push('Password must be at least 6 characters')
  }
  
  return errors
}

const handleLogin = async () => {
  error.value = ''
  
  // Validate form
  const validationErrors = validateLogin()
  if (validationErrors.length > 0) {
    error.value = validationErrors[0]
    showToast(validationErrors[0], 'error')
    return
  }
  
  loading.value = true

  try {
    const result = await authStore.login(username.value.trim(), password.value)
    
    if (result.success) {
      showToast('Login successful!', 'success')
      
      // Redirect to the original destination or based on role
      const redirect = route.query.redirect
      if (redirect && typeof redirect === 'string') {
        router.push(redirect)
      } else if (result.user.role === 'admin') {
        router.push('/admin')
      } else {
        router.push('/')
      }
    } else {
      const errorMsg = result.error || 'Invalid username or password'
      error.value = errorMsg
      showToast(errorMsg, 'error')
    }
  } catch (err) {
    const errorMsg = err.response?.data?.message || err.message || 'An error occurred. Please try again.'
    error.value = errorMsg
    showToast(errorMsg, 'error')
    console.error('Login error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.card {
  border: none;
  border-radius: 20px;
  background: linear-gradient(135deg, #FFFFFF 0%, #F9F7F4 100%);
  box-shadow: 0 8px 32px rgba(160, 137, 99, 0.15);
  backdrop-filter: blur(10px);
}

.card-title {
  color: #A08963;
  font-weight: 700;
  font-size: 2rem;
  letter-spacing: -0.5px;
}

.form-control {
  border-radius: 10px;
  border: 2px solid #E8DDCC;
  padding: 0.875rem 1.25rem;
  font-size: 1rem;
}

.form-control:focus {
  border-color: #A08963;
  box-shadow: 0 0 0 0.25rem rgba(160, 137, 99, 0.15);
}

.btn-primary {
  border-radius: 10px;
  padding: 0.875rem;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

small {
  color: #8B7D6B;
  line-height: 1.8;
}
</style>

