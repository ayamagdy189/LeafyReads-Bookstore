<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <h1 class="mb-4">{{ isEdit ? 'Edit Author' : 'Create New Author' }}</h1>

        <form @submit.prevent="handleSubmit" novalidate :class="{ 'was-validated': submitted }">
          <!-- Name -->
          <div class="mb-3">
            <label for="name" class="form-label">Name <span class="text-danger">*</span></label>
            <div class="input-group">
              <input
                id="name"
                v-model="formData.name"
                type="text"
                class="form-control"
                :class="{ 
                  'is-invalid': errors.name || (submitted && !formData.name.trim()),
                  'is-valid': submitted && !errors.name && formData.name.trim() && formData.name.trim().length >= 2
                }"
                required
                minlength="2"
                maxlength="60"
                aria-describedby="name-feedback"
              />
              <span v-if="submitted && !errors.name && formData.name.trim() && formData.name.trim().length >= 2" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && (errors.name || !formData.name.trim())" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div id="name-feedback" class="invalid-feedback">{{ errors.name || (submitted && !formData.name.trim() ? 'Name is required' : '') }}</div>
          </div>

          <!-- Bio -->
          <div class="mb-3">
            <label for="bio" class="form-label">Biography</label>
            <div class="input-group">
              <textarea
                id="bio"
                v-model="formData.bio"
                class="form-control"
                :class="{ 
                  'is-invalid': errors.bio || (submitted && formData.bio && formData.bio.length > 800),
                  'is-valid': submitted && !errors.bio && formData.bio && formData.bio.length <= 800
                }"
                rows="5"
                maxlength="800"
                aria-describedby="bio-feedback"
              ></textarea>
              <span v-if="submitted && !errors.bio && formData.bio && formData.bio.length <= 800 && formData.bio.length > 0" class="input-group-text bg-success text-white align-items-start pt-3">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && (errors.bio || (formData.bio && formData.bio.length > 800))" class="input-group-text bg-danger text-white align-items-start pt-3">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div class="form-text">{{ formData.bio?.length || 0 }}/800 characters</div>
            <div id="bio-feedback" class="invalid-feedback">{{ errors.bio }}</div>
          </div>

          <!-- Avatar Image -->
          <div class="mb-3">
            <label for="avatarImage" class="form-label">Avatar Image</label>
            <div class="mb-2">
              <div class="btn-group w-100" role="group">
                <input type="radio" class="btn-check" name="avatarType" id="avatarTypeUrl" value="url" v-model="avatarImageType" />
                <label class="btn btn-outline-secondary" for="avatarTypeUrl" style="color: var(--text-primary); border-color: var(--primary-color);">URL</label>
                <input type="radio" class="btn-check" name="avatarType" id="avatarTypeUpload" value="upload" v-model="avatarImageType" />
                <label class="btn btn-outline-secondary" for="avatarTypeUpload" style="color: var(--text-primary); border-color: var(--primary-color);">Upload</label>
              </div>
            </div>
            
            <!-- URL Input -->
            <div v-if="avatarImageType === 'url'" class="input-group">
              <input
                id="avatarUrl"
                v-model="formData.avatarUrl"
                type="url"
                class="form-control"
                :class="{ 
                  'is-invalid': errors.avatarUrl || (submitted && formData.avatarUrl && formData.avatarUrl.trim() && !isValidUrl(formData.avatarUrl)),
                  'is-valid': submitted && formData.avatarUrl && formData.avatarUrl.trim() && isValidUrl(formData.avatarUrl)
                }"
                aria-describedby="avatarUrl-feedback"
              />
              <span v-if="submitted && formData.avatarUrl && formData.avatarUrl.trim() && isValidUrl(formData.avatarUrl)" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && formData.avatarUrl && formData.avatarUrl.trim() && !isValidUrl(formData.avatarUrl)" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            
            <!-- File Upload -->
            <div v-if="avatarImageType === 'upload'" class="input-group">
              <input
                id="avatarFile"
                type="file"
                accept="image/*"
                class="form-control"
                :class="{ 
                  'is-invalid': errors.avatarFile || (submitted && avatarFile && !isValidImageFile(avatarFile)),
                  'is-valid': submitted && avatarFile && isValidImageFile(avatarFile)
                }"
                @change="handleFileChange"
                aria-describedby="avatarFile-feedback"
              />
              <span v-if="submitted && avatarFile && isValidImageFile(avatarFile)" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && avatarFile && !isValidImageFile(avatarFile)" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            
            <div id="avatarUrl-feedback" class="invalid-feedback">{{ errors.avatarUrl || errors.avatarFile }}</div>
            <div v-if="(formData.avatarUrl && !errors.avatarUrl && isValidUrl(formData.avatarUrl)) || (avatarFilePreview)" class="mt-2">
              <img :src="avatarFilePreview || formData.avatarUrl" alt="Avatar preview" style="width: 100px; height: 100px; object-fit: cover;" class="rounded-circle" />
            </div>
          </div>

          <!-- Buttons -->
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ loading ? 'Saving...' : (isEdit ? 'Update Author' : 'Create Author') }}
            </button>
            <router-link to="/admin/authors" class="btn btn-outline-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthorsStore } from '@/stores/authors'
import { useToast } from '@/composables/useToast'
import { validateAuthor } from '@/utils/validation'

const route = useRoute()
const router = useRouter()
const authorsStore = useAuthorsStore()
const { success, error } = useToast()

const isEdit = computed(() => !!route.params.id)

const formData = ref({
  name: '',
  bio: '',
  avatarUrl: ''
})

const avatarImageType = ref('url')
const avatarFile = ref(null)
const avatarFilePreview = ref(null)
const errors = ref({})
const submitted = ref(false)
const loading = ref(false)

// Check if URL is valid
const isValidUrl = (url) => {
  if (!url || !url.trim()) return false
  try {
    const urlObj = new URL(url)
    return ['http:', 'https:'].includes(urlObj.protocol)
  } catch {
    return false
  }
}

// Check if file is valid image
const isValidImageFile = (file) => {
  if (!file) return false
  return file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024
}

// Handle file change
const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      errors.value.avatarFile = 'Please select a valid image file'
      avatarFile.value = null
      avatarFilePreview.value = null
      return
    }
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      errors.value.avatarFile = 'Image size must be less than 5MB'
      avatarFile.value = null
      avatarFilePreview.value = null
      return
    }
    avatarFile.value = file
    errors.value.avatarFile = ''
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarFilePreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  } else {
    avatarFile.value = null
    avatarFilePreview.value = null
  }
}

// Real-time validation for name
watch(() => formData.value.name, (newVal) => {
  if (submitted.value) {
    if (!newVal || !newVal.trim()) {
      errors.value.name = 'Name is required'
    } else if (newVal.trim().length < 2) {
      errors.value.name = 'Name must be at least 2 characters'
    } else if (newVal.trim().length > 60) {
      errors.value.name = 'Name must not exceed 60 characters'
    } else {
      // Check for duplicate
      const trimmedName = newVal.trim().toLowerCase()
      const duplicate = authorsStore.authors.find(
        a => a.name.toLowerCase() === trimmedName && (!isEdit.value || a.id !== route.params.id)
      )
      if (duplicate) {
        errors.value.name = 'An author with this name already exists'
      } else {
        errors.value.name = ''
      }
    }
  }
})

// Real-time validation for bio
watch(() => formData.value.bio, (newVal) => {
  if (submitted.value && newVal && newVal.length > 800) {
    errors.value.bio = 'Bio must not exceed 800 characters'
  } else {
    errors.value.bio = ''
  }
})

// Real-time validation for avatar URL
watch([() => formData.value.avatarUrl, () => avatarImageType, () => avatarFile], ([url, type, file]) => {
  if (submitted.value) {
    if (type === 'url' && url && url.trim()) {
      if (!isValidUrl(url)) {
        errors.value.avatarUrl = 'Avatar URL must be a valid URL'
      } else {
        errors.value.avatarUrl = ''
      }
    } else if (type === 'upload' && file) {
      if (!isValidImageFile(file)) {
        errors.value.avatarFile = 'Please select a valid image file (max 5MB)'
      } else {
        errors.value.avatarFile = ''
      }
    }
  }
})

// Check if form is valid
const isFormValid = computed(() => {
  if (!submitted.value) return true
  
  return formData.value.name && 
         formData.value.name.trim().length >= 2 &&
         formData.value.name.trim().length <= 60 &&
         (!formData.value.bio || formData.value.bio.length <= 800) &&
         ((avatarImageType.value === 'url' && (!formData.value.avatarUrl || isValidUrl(formData.value.avatarUrl))) ||
          (avatarImageType.value === 'upload' && (!avatarFile.value || isValidImageFile(avatarFile.value)))) &&
         Object.keys(errors.value).length === 0
})

// Validate form
const validateForm = () => {
  errors.value = {}
  submitted.value = true

  // Basic HTML5 validation first
  const form = document.querySelector('form')
  if (!form.checkValidity()) {
    form.reportValidity()
    return false
  }

  const validation = validateAuthor(formData.value, authorsStore.authors, isEdit.value)

  if (!validation.isValid) {
    errors.value = validation.errors
    isValid.value = false
    
    // Show toast for first error
    const firstError = Object.values(validation.errors)[0]
    if (firstError) {
      error(firstError)
    }
    return false
  }

  // Validate avatar image if provided
  if (avatarImageType.value === 'url' && formData.value.avatarUrl && formData.value.avatarUrl.trim()) {
    if (!isValidUrl(formData.value.avatarUrl)) {
      errors.value.avatarUrl = 'Avatar URL must be a valid URL'
      error('Avatar URL must be a valid URL')
      return false
    }
  } else if (avatarImageType.value === 'upload' && avatarFile.value) {
    if (!isValidImageFile(avatarFile.value)) {
      errors.value.avatarFile = 'Please select a valid image file (max 5MB)'
      error('Please select a valid image file (max 5MB)')
      return false
    }
  }

  isValid.value = true
  return true
}

const handleSubmit = async () => {
  if (!validateForm()) {
    // Scroll to first error
    const firstErrorField = document.querySelector('.is-invalid')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
      firstErrorField.focus()
    }
    return
  }

  loading.value = true
  try {
    // Handle avatar image
    let avatarImageUrl = formData.value.avatarUrl
    if (avatarImageType.value === 'upload' && avatarFile.value) {
      // In a real app, you would upload the file to a server
      // For now, we'll use the preview as a data URL
      avatarImageUrl = avatarFilePreview.value
    }

    const data = {
      ...formData.value,
      avatarUrl: avatarImageUrl
    }

    if (isEdit.value) {
      await authorsStore.update(route.params.id, data)
      success('Author updated successfully')
    } else {
      await authorsStore.create(data)
      success('Author created successfully')
    }
    router.push('/admin/authors')
  } catch (err) {
    const errorMessage = err.response?.data?.message || err.message || 'Failed to save author'
    error(errorMessage)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (isEdit.value) {
    loading.value = true
    try {
      const author = await authorsStore.fetchById(route.params.id)
      if (author) {
        formData.value = {
          name: author.name || '',
          bio: author.bio || '',
          avatarUrl: author.avatarUrl || ''
        }
        if (author.avatarUrl) {
          avatarImageType.value = 'url'
        }
      }
    } catch (err) {
      error('Failed to load author')
    } finally {
      loading.value = false
    }
  }
})
</script>

<style scoped>
.input-group-text {
  min-width: 40px;
  justify-content: center;
}

.btn-check:checked + .btn-outline-secondary {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

.btn-check:focus + .btn-outline-secondary {
  box-shadow: 0 0 0 0.2rem rgba(211, 157, 85, 0.25);
}
</style>
