<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <h1 class="mb-4">{{ isEdit ? 'Edit Book' : 'Create New Book' }}</h1>

        <form @submit.prevent="handleSubmit" novalidate :class="{ 'was-validated': submitted }">
          <!-- Title -->
          <div class="mb-3">
            <label for="title" class="form-label">Title <span class="text-danger">*</span></label>
            <div class="input-group">
              <input
                id="title"
                v-model="formData.title"
                type="text"
                class="form-control"
                :class="{ 
                  'is-invalid': formData.title && (!isValidTitle(formData.title) || errors.title),
                  'is-valid': formData.title && isValidTitle(formData.title) && !errors.title
                }"
                required
                minlength="3"
                maxlength="100"
                aria-describedby="title-feedback"
              />
              <span v-if="formData.title && isValidTitle(formData.title) && !errors.title" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="formData.title && (!isValidTitle(formData.title) || errors.title)" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div id="title-feedback" class="invalid-feedback">{{ errors.title || (submitted && !formData.title.trim() ? 'Title is required' : '') }}</div>
          </div>

          <!-- Author -->
          <div class="mb-3">
            <label for="authorId" class="form-label">Author <span class="text-danger">*</span></label>
            <div class="input-group">
              <select
                id="authorId"
                v-model="formData.authorId"
                class="form-select"
                :class="{ 
                  'is-invalid': errors.authorId || (submitted && !formData.authorId),
                  'is-valid': submitted && !errors.authorId && formData.authorId
                }"
                required
                aria-describedby="authorId-feedback"
              >
                <option value="">Select an author</option>
                <option
                  v-for="author in authors"
                  :key="author.id"
                  :value="author.id"
                >{{ author.name }}</option>
              </select>
              <span v-if="submitted && !errors.authorId && formData.authorId" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && (errors.authorId || !formData.authorId)" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div id="authorId-feedback" class="invalid-feedback">{{ errors.authorId || (submitted && !formData.authorId ? 'Author is required' : '') }}</div>
          </div>

          <!-- Year -->
          <div class="mb-3">
            <label for="year" class="form-label">Year <span class="text-danger">*</span></label>
            <div class="input-group">
              <input
                id="year"
                v-model.number="formData.year"
                type="number"
                class="form-control"
                :class="{ 
                  'is-invalid': errors.year || (submitted && (!formData.year || isNaN(formData.year))),
                  'is-valid': submitted && !errors.year && formData.year && !isNaN(formData.year) && formData.year >= 1800 && formData.year <= currentYear
                }"
                required
                min="1800"
                :max="currentYear"
                step="1"
                aria-describedby="year-feedback"
              />
              <span v-if="submitted && !errors.year && formData.year && !isNaN(formData.year) && formData.year >= 1800 && formData.year <= currentYear" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && (errors.year || !formData.year || isNaN(formData.year))" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div id="year-feedback" class="invalid-feedback">{{ errors.year || (submitted && (!formData.year || isNaN(formData.year)) ? 'Year is required' : '') }}</div>
          </div>

          <!-- Description -->
          <div class="mb-3">
            <label for="description" class="form-label">Description <span class="text-danger">*</span></label>
            <div class="input-group">
              <textarea
                id="description"
                v-model="formData.description"
                class="form-control"
                :class="{ 
                  'is-invalid': errors.description || (submitted && (!formData.description || formData.description.length < 100)),
                  'is-valid': submitted && !errors.description && formData.description && formData.description.length >= 100
                }"
                rows="5"
                minlength="100"
                maxlength="2000"
                required
                aria-describedby="description-feedback"
              ></textarea>
              <span v-if="submitted && !errors.description && formData.description && formData.description.length >= 100" class="input-group-text bg-success text-white align-items-start pt-3">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && (errors.description || !formData.description || formData.description.length < 100)" class="input-group-text bg-danger text-white align-items-start pt-3">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div class="form-text">
              {{ formData.description?.length || 0 }}/2000 characters 
              <span v-if="formData.description && formData.description.length < 100" class="text-danger">
                (Minimum 100 characters required)
              </span>
            </div>
            <div id="description-feedback" class="invalid-feedback">{{ errors.description || (submitted && (!formData.description || formData.description.length < 100) ? 'Description must be at least 100 characters' : '') }}</div>
          </div>

          <!-- Cover Image -->
          <div class="mb-3">
            <label for="coverImage" class="form-label">Cover Image <span class="text-danger">*</span></label>
            <div class="input-group">
              <input
                id="coverFile"
                type="file"
                accept="image/*"
                class="form-control"
                :class="{ 
                  'is-invalid': errors.coverFile || (submitted && !coverFile),
                  'is-valid': submitted && coverFile && !errors.coverFile
                }"
                @change="handleFileChange"
                required
                aria-describedby="coverFile-feedback"
              />
              <span v-if="submitted && coverFile && !errors.coverFile" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && (errors.coverFile || !coverFile)" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div id="coverFile-feedback" class="invalid-feedback">{{ errors.coverFile || (submitted && !coverFile ? 'Cover image is required' : '') }}</div>
            <div class="form-text">Please upload a cover image. File must be a valid image (max 5MB).</div>
            <div v-if="coverFilePreview" class="mt-2">
              <img :src="coverFilePreview" alt="Cover preview" style="max-width: 200px; max-height: 300px;" class="img-thumbnail" />
            </div>
          </div>

          <!-- Tags -->
          <div class="mb-3">
            <label for="tags" class="form-label">Tags <span class="text-danger">*</span></label>
            <div class="input-group">
              <select
                id="tags"
                v-model="formData.tags"
                multiple
                class="form-select"
                :class="{ 
                  'is-invalid': errors.tags || (submitted && (!formData.tags || formData.tags.length === 0)),
                  'is-valid': submitted && !errors.tags && formData.tags && formData.tags.length > 0
                }"
                required
                size="5"
                aria-describedby="tags-feedback"
              >
                <option v-for="tag in availableTags" :key="tag" :value="tag">{{ tag }}</option>
              </select>
              <span v-if="submitted && !errors.tags && formData.tags && formData.tags.length > 0" class="input-group-text bg-success text-white">
                <i class="bi bi-check-circle-fill"></i>
              </span>
              <span v-if="submitted && (errors.tags || !formData.tags || formData.tags.length === 0)" class="input-group-text bg-danger text-white">
                <i class="bi bi-x-circle-fill"></i>
              </span>
            </div>
            <div class="form-text">
              <i class="bi bi-info-circle me-1"></i>
              <strong>How to select multiple tags:</strong> Hold <kbd>Ctrl</kbd> (Windows) or <kbd>Cmd</kbd> (Mac) and click to select multiple tags. You can also click and drag to select a range. Select at least one tag.
            </div>
            <div id="tags-feedback" class="invalid-feedback">{{ errors.tags || (submitted && (!formData.tags || formData.tags.length === 0) ? 'At least one tag is required' : '') }}</div>
            <div v-if="formData.tags && formData.tags.length > 0" class="mt-2">
              <span
                v-for="tag in formData.tags"
                :key="tag"
                class="badge bg-primary me-1 mb-1"
              >{{ tag }}</span>
            </div>
          </div>

          <!-- Buttons -->
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ loading ? 'Saving...' : (isEdit ? 'Update Book' : 'Create Book') }}
            </button>
            <router-link to="/admin/books" class="btn btn-outline-secondary">Cancel</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { useAuthorsStore } from '@/stores/authors'
import { useToast } from '@/composables/useToast'
import { validateBook } from '@/utils/validation'
import { booksAPI, authorsAPI } from '@/services/api'

const route = useRoute()
const router = useRouter()
const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()
const { success, error } = useToast()

const isEdit = computed(() => !!route.params.id)
const currentYear = new Date().getFullYear()

// Available tags - predefined list
const availableTags = ref([
  'Fiction',
  'Non-Fiction',
  'Fantasy',
  'Science Fiction',
  'Mystery',
  'Romance',
  'Thriller',
  'Horror',
  'Historical Fiction',
  'Biography',
  'Autobiography',
  'Memoir',
  'Self-Help',
  'Business',
  'Philosophy',
  'Poetry',
  'Drama',
  'Comedy',
  'Adventure',
  'Young Adult',
  'Children',
  'Educational',
  'Religion',
  'Health',
  'Cooking',
  'Travel',
  'Art',
  'Music',
  'Sports',
  'Technology'
])

const formData = ref({
  title: '',
  authorId: '',
  year: currentYear,
  description: '',
  coverUrl: '',
  tags: []
})

const coverFile = ref(null)
const coverFilePreview = ref(null)
const errors = ref({})
const submitted = ref(false)
const loading = ref(false)

const authors = computed(() => authorsStore.authors)

// Check if title is valid (letters only, more than one letter, at least 3 characters)
const isValidTitle = (text) => {
  if (!text || !text.trim()) return false
  const trimmed = text.trim()
  if (trimmed.length < 3) return false
  
  // Check if contains only letters (and spaces, apostrophes, hyphens for compound words)
  // Must have at least 2 letters
  const letterPattern = /[a-zA-Z\u0600-\u06FF]/
  const lettersOnlyPattern = /^[a-zA-Z\u0600-\u06FF\s'-]+$/
  
  // Count letters
  const letterCount = (trimmed.match(/[a-zA-Z\u0600-\u06FF]/g) || []).length
  
  // Must have at least 2 letters and only contain letters/spaces/apostrophes/hyphens
  return letterCount >= 2 && lettersOnlyPattern.test(trimmed) && letterPattern.test(trimmed)
}

// Handle file change
const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      errors.value.coverFile = 'Please select a valid image file'
      coverFile.value = null
      coverFilePreview.value = null
      return
    }
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      errors.value.coverFile = 'Image size must be less than 5MB'
      coverFile.value = null
      coverFilePreview.value = null
      return
    }
    coverFile.value = file
    errors.value.coverFile = ''
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      coverFilePreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  } else {
    coverFile.value = null
    coverFilePreview.value = null
  }
}

// Real-time validation for title
watch(() => formData.value.title, (newVal) => {
  // Validate in real-time as user types
  if (!newVal || !newVal.trim()) {
    errors.value.title = ''
  } else if (newVal.trim().length < 3) {
    errors.value.title = 'Title must be at least 3 characters'
  } else if (newVal.trim().length > 100) {
    errors.value.title = 'Title must not exceed 100 characters'
  } else if (!isValidTitle(newVal)) {
    errors.value.title = 'Title must contain letters only (at least 2 letters, no numbers)'
  } else {
    errors.value.title = ''
  }
})

// Real-time validation for author
watch(() => formData.value.authorId, (newVal) => {
  if (submitted.value && !newVal) {
    errors.value.authorId = 'Author is required'
  } else if (submitted.value && newVal) {
    errors.value.authorId = ''
  }
})

// Real-time validation for year
watch(() => formData.value.year, (newVal) => {
  if (submitted.value) {
    if (!newVal || isNaN(newVal)) {
      errors.value.year = 'Year is required'
    } else if (newVal < 1800 || newVal > currentYear) {
      errors.value.year = `Year must be between 1800 and ${currentYear}`
    } else {
      errors.value.year = ''
    }
  }
})

// Real-time validation for description
watch(() => formData.value.description, (newVal) => {
  if (submitted.value) {
    if (!newVal || newVal.length === 0) {
      errors.value.description = 'Description is required and must be at least 100 characters'
    } else if (newVal.length < 100) {
      errors.value.description = `Description must be at least 100 characters (${newVal.length}/100)`
    } else if (newVal.length > 2000) {
      errors.value.description = 'Description must not exceed 2000 characters'
    } else {
      errors.value.description = ''
    }
  }
})

// Real-time validation for cover image
watch(() => coverFile.value, (file) => {
  if (submitted.value) {
    // Cover image is required
    if (!file) {
      errors.value.coverFile = 'Cover image is required'
    } else {
      // File validation is done in handleFileChange
      if (errors.value.coverFile) {
        // Keep existing error if any (from handleFileChange)
      } else {
        errors.value.coverFile = ''
      }
    }
  }
})

// Real-time validation for tags
watch(() => formData.value.tags, (newVal) => {
  if (submitted.value) {
    if (!newVal || newVal.length === 0) {
      errors.value.tags = 'At least one tag is required'
    } else if (newVal.length > 8) {
      errors.value.tags = 'Maximum 8 tags allowed'
    } else {
      errors.value.tags = ''
    }
  }
})

// Check if form is valid - removed to allow submit button to work

// Validate form
const validateForm = async () => {
  errors.value = {}
  submitted.value = true

  // Title validation
  if (!formData.value.title || !formData.value.title.trim()) {
    errors.value.title = 'Title is required'
  } else if (formData.value.title.trim().length < 3) {
    errors.value.title = 'Title must be at least 3 characters'
  } else if (formData.value.title.trim().length > 100) {
    errors.value.title = 'Title must not exceed 100 characters'
  } else if (!isValidTitle(formData.value.title)) {
    errors.value.title = 'Title must contain letters only (at least 2 letters, no numbers)'
  }

  // Author validation
  if (!formData.value.authorId) {
    errors.value.authorId = 'Author is required'
  }

  // Year validation
  if (!formData.value.year || isNaN(formData.value.year)) {
    errors.value.year = 'Year is required'
  } else if (formData.value.year < 1800 || formData.value.year > currentYear) {
    errors.value.year = `Year must be between 1800 and ${currentYear}`
  }

  // Description validation
  if (!formData.value.description || formData.value.description.length === 0) {
    errors.value.description = 'Description is required and must be at least 100 characters'
  } else if (formData.value.description.length < 100) {
    errors.value.description = `Description must be at least 100 characters (${formData.value.description.length}/100)`
  } else if (formData.value.description.length > 2000) {
    errors.value.description = 'Description must not exceed 2000 characters'
  }

  // Cover image validation - required
  if (!coverFile.value) {
    errors.value.coverFile = 'Cover image is required'
  } else {
    // File validation errors are set in handleFileChange
    // If there's an error, it's already in errors.value.coverFile
  }

  // Tags validation
  if (!formData.value.tags || formData.value.tags.length === 0) {
    errors.value.tags = 'At least one tag is required'
  } else if (formData.value.tags.length > 8) {
    errors.value.tags = 'Maximum 8 tags allowed'
  }

  // Additional validation using validation.js
  const validation = await validateBook(
    {
      ...formData.value,
      coverUrl: coverFilePreview.value || ''
    },
    booksAPI,
    authorsAPI,
    isEdit.value
  )

  // Merge validation errors
  Object.assign(errors.value, validation.errors)

  if (Object.keys(errors.value).length > 0) {
    const firstError = Object.values(errors.value)[0]
    if (firstError) {
      error(firstError)
    }
    return false
  }

  return true
}

const handleSubmit = async () => {
  if (!(await validateForm())) {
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
    // Handle cover image - optional
    const coverImageUrl = coverFilePreview.value || ''

    const data = {
      ...formData.value,
      authorId: parseInt(formData.value.authorId),
      year: parseInt(formData.value.year),
      coverUrl: coverImageUrl // Empty string if no image provided
    }

    if (isEdit.value) {
      await booksStore.update(route.params.id, data)
      success('Book updated successfully')
    } else {
      await booksStore.create(data)
      success('Book created successfully')
    }
    router.push('/admin/books')
  } catch (err) {
    const errorMessage = err.response?.data?.message || err.message || 'Failed to save book'
    error(errorMessage)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  try {
    await authorsStore.fetchList()

    if (isEdit.value) {
      loading.value = true
      const book = await booksStore.fetchById(route.params.id)
      if (book) {
        formData.value = {
          title: book.title || '',
          authorId: book.authorId || '',
          year: book.year || currentYear,
          description: book.description || '',
          coverUrl: book.coverUrl || '',
          tags: book.tags || []
        }
        // If editing and book has coverUrl, show it as preview
        if (book.coverUrl) {
          coverFilePreview.value = book.coverUrl
        }
      }
      loading.value = false
    }
  } catch (err) {
    error('Failed to load data')
  }
})
</script>

<style scoped>
.input-group-text {
  min-width: 40px;
  justify-content: center;
}

.form-select[multiple] {
  min-height: 150px;
  padding: 0.5rem;
}

.form-select[multiple] option {
  padding: 0.5rem;
  margin: 0.25rem 0;
  border-radius: 4px;
}

.form-select[multiple] option:checked {
  background: var(--primary-color) linear-gradient(0deg, var(--primary-color) 0%, var(--primary-color) 100%);
  color: white;
}

.form-select[multiple] option:hover {
  background: var(--primary-lightest);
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
