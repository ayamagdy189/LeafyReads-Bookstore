<template>
  <div class="container">
    <LoadingSpinner v-if="loading" />
    <div v-else-if="author" class="row">
      <div class="col-md-4 mb-4 text-center">
        <img
          v-if="author.avatarUrl"
          :src="author.avatarUrl"
          :alt="author.name"
          class="img-fluid rounded-circle shadow mb-3"
          style="width: 200px; height: 200px; object-fit: cover;"
        />
        <div v-else class="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style="width: 200px; height: 200px;">
          <span class="text-muted">No avatar</span>
        </div>
        <h2>{{ author.name }}</h2>
      </div>
      <div class="col-md-8">
        <div class="mb-4">
          <h3>Biography</h3>
          <p class="text-muted">{{ author.bio || 'No biography available.' }}</p>
        </div>

        <!-- Author's Books -->
        <div v-if="authorBooks.length > 0" class="mb-4">
          <h3>Books by {{ author.name }}</h3>
          <div class="row g-3">
            <div
              v-for="book in authorBooks"
              :key="book.id"
              class="col-md-6"
            >
              <div class="card">
                <div class="card-body">
                  <h5 class="card-title">{{ book.title }}</h5>
                  <p class="card-text text-muted small mb-2" v-if="book.year">
                    Published: {{ book.year }}
                  </p>
                  <div v-if="book.tags && book.tags.length > 0" class="mb-2">
                    <span
                      v-for="tag in book.tags"
                      :key="tag"
                      class="badge bg-secondary me-1"
                    >{{ tag }}</span>
                  </div>
                  <router-link
                    :to="{ name: 'book-detail', params: { id: book.id } }"
                    class="btn btn-sm btn-outline-primary"
                  >
                    View Book
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="mb-4">
          <p class="text-muted">No books available for this author.</p>
        </div>

        <div class="d-flex gap-2">
          <router-link to="/authors" class="btn btn-outline-secondary">Back to Authors</router-link>
          <router-link to="/admin/authors" class="btn btn-outline-primary">Manage Authors</router-link>
        </div>
      </div>
    </div>
    <EmptyState
      v-else
      title="Author not found"
      message="The author you're looking for doesn't exist."
    >
      <router-link to="/authors" class="btn btn-primary mt-3">Back to Authors</router-link>
    </EmptyState>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthorsStore } from '@/stores/authors'
import { useBooksStore } from '@/stores/books'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const route = useRoute()
const authorsStore = useAuthorsStore()
const booksStore = useBooksStore()

const loading = ref(false)

const author = computed(() => authorsStore.currentAuthor)

const authorBooks = computed(() => {
  if (!author.value) return []
  return booksStore.books.filter(book => book.authorId === author.value.id)
})

onMounted(async () => {
  loading.value = true
  try {
    await Promise.all([
      authorsStore.fetchById(route.params.id),
      booksStore.fetchList()
    ])
  } catch (error) {
    console.error('Failed to load author:', error)
  } finally {
    loading.value = false
  }
})
</script>



