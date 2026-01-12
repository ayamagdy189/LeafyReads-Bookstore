<template>

   <!-- Hero Section -->
    <section class="hero text-center" style="margin-top: 0; padding-top: 6rem;">
      <h1 class="display-4 fw-bold mb-3">Welcome to Leafy Reads</h1>
      <p class="lead text-muted mb-4">
        Discover amazing books and explore the works of talented authors
      </p>
      <div class="d-flex gap-3 justify-content-center flex-wrap">
        <router-link to="/books" class="btn btn-primary btn-lg">Browse Books</router-link>
        <router-link to="/authors" class="btn btn-outline-primary btn-lg">View Authors</router-link>
        <router-link to="/about" class="btn btn-outline-secondary btn-lg">Learn More</router-link>
      </div>
    </section>

  <div class="container ">
   
    <!-- Features Section -->
    <section class="features mb-5">
      <h2 class="text-center mb-4">Features</h2>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="card h-100 text-center">
            <div class="card-body">
              <div class="mb-3">
                <i class="bi bi-book-fill" style="font-size: 3.5rem; color: var(--primary-color);"></i>
              </div>
              <h5 class="card-title">Extensive Library</h5>
              <p class="card-text">Browse through our vast collection of books from various genres and authors.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100 text-center">
            <div class="card-body">
              <div class="mb-3">
                <i class="bi bi-person-badge-fill" style="font-size: 3.5rem; color: var(--primary-color);"></i>
              </div>
              <h5 class="card-title">Author Profiles</h5>
              <p class="card-text">Learn about your favorite authors and discover new ones.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100 text-center">
            <div class="card-body">
              <div class="mb-3">
                <i class="bi bi-search-heart-fill" style="font-size: 3.5rem; color: var(--primary-color);"></i>
              </div>
              <h5 class="card-title">Easy Search</h5>
              <p class="card-text">Find books and authors quickly with our powerful search features.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Books Section -->
    <section class="recent-books">
      <h2 class="mb-4">Recent Books</h2>
      <LoadingSpinner v-if="loading" />
      <div v-else-if="recentBooks.length > 0" class="row g-4">
        <div
          v-for="book in recentBooks"
          :key="book.id"
          class="col-md-4"
        >
          <BookCard :book="book" />
        </div>
      </div>
      <EmptyState
        v-else
        title="No books available"
        message="Check back later for new books!"
      />
      <div class="text-center mt-4">
        <router-link to="/books" class="btn btn-outline-primary">View All Books</router-link>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta text-center py-5 mt-5 bg-light rounded">
      <h2 class="mb-3">Ready to Explore?</h2>
      <p class="text-muted mb-4">Start browsing our collection or manage your library in the admin panel.</p>
      <div class="d-flex gap-3 justify-content-center flex-wrap">
        <router-link to="/books" class="btn btn-primary btn-lg">Browse Books</router-link>
        <router-link v-if="authStore.isAuthenticated && authStore.isAdmin" to="/admin" class="btn btn-outline-primary btn-lg">Admin Dashboard</router-link>
        <router-link v-else-if="!authStore.isAuthenticated" to="/login" class="btn btn-outline-primary btn-lg">Login</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useBooksStore } from '@/stores/books'
import { useAuthStore } from '@/stores/auth'
import BookCard from '@/components/books/BookCard.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const booksStore = useBooksStore()
const authStore = useAuthStore()
const recentBooks = ref([])
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    const books = await booksStore.fetchList()
    recentBooks.value = books.slice(0, 4)
  } catch (error) {
    console.error('Failed to load recent books:', error)
  } finally {
    loading.value = false
  }
})
</script>


ALL

