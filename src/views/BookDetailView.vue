<template>
  <div class="container">
    <LoadingSpinner v-if="loading" />
    <div v-else-if="book" class="row g-4">
      <div class="col-lg-5 col-md-6 mb-4">
        <div class="sticky-top" style="top: 20px;">
          <img
            v-if="book.coverUrl"
            :src="book.coverUrl"
            :alt="book.title"
            class="img-fluid rounded shadow-lg w-100"
            style="max-height: 700px; object-fit: contain; background: var(--bg-primary); padding: 1rem;"
          />
          <div v-else class="bg-light rounded d-flex align-items-center justify-content-center shadow-lg" style="height: 600px; min-height: 500px;">
            <span class="text-muted">No cover image</span>
          </div>
        </div>
      </div>
      <div class="col-lg-7 col-md-6">
        <h1 class="display-4 mb-4 fw-bold">{{ book.title }}</h1>
        <div class="mb-4">
          <p class="mb-3" style="font-size: 1.1rem;">
            <strong style="color: var(--text-primary);">Author:</strong>
            <router-link
              v-if="author"
              :to="{ name: 'author-detail', params: { id: author.id } }"
              class="text-decoration-none ms-2"
              style="color: var(--primary-color); font-size: 1.1rem;"
            >{{ author.name }}</router-link>
            <span v-else class="ms-2">Unknown</span>
          </p>
          <p class="mb-3" v-if="book.year" style="font-size: 1.1rem;">
            <strong style="color: var(--text-primary);">Year:</strong> 
            <span style="color: var(--text-primary);">{{ book.year }}</span>
          </p>
          <div v-if="book.tags && book.tags.length > 0" class="mb-4">
            <strong class="d-block mb-2" style="color: var(--text-primary); font-size: 1.1rem;">Tags:</strong>
            <span
              v-for="tag in book.tags"
              :key="tag"
              class="badge bg-secondary me-2 mb-2"
              style="font-size: 0.9rem; padding: 0.5rem 0.75rem;"
            >{{ tag }}</span>
          </div>
        </div>
        <div class="mb-4">
          <h2 class="mb-3" style="color: var(--text-primary);">Description</h2>
          <p class="lead" style="color: var(--text-primary); line-height: 1.8; font-size: 1.1rem;">
            {{ book.description || 'No description available.' }}
          </p>
        </div>
        <div class="d-flex gap-2 mt-5">
          <router-link to="/books" class="btn btn-outline-secondary">Back to Books</router-link>
          <router-link v-if="authStore.isAuthenticated && authStore.isAdmin" to="/admin/books" class="btn btn-outline-primary">Manage Books</router-link>
        </div>
      </div>
    </div>
    <EmptyState
      v-else
      title="Book not found"
      message="The book you're looking for doesn't exist."
    >
      <router-link to="/books" class="btn btn-primary mt-3">Back to Books</router-link>
    </EmptyState>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { useAuthorsStore } from '@/stores/authors'
import { useAuthStore } from '@/stores/auth'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const route = useRoute()
const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()
const authStore = useAuthStore()

const loading = ref(false)

const book = computed(() => booksStore.currentBook)

const author = computed(() => {
  if (!book.value) return null
  return authorsStore.authors.find(a => a.id === book.value.authorId)
})

onMounted(async () => {
  loading.value = true
  try {
    await Promise.all([
      booksStore.fetchById(route.params.id),
      authorsStore.fetchList()
    ])
  } catch (error) {
    console.error('Failed to load book:', error)
  } finally {
    loading.value = false
  }
})
</script>




