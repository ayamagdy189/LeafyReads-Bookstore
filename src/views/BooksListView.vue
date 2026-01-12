<template>
  <div class="container">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Books</h1>
    </div>

    <!-- Search and Filter -->
    <div class="row mb-4">
      <div class="col-md-6">
        <input
          v-model="searchQuery"
          type="text"
          class="form-control"
          placeholder="Search by title..."
          @input="handleSearch"
        />
      </div>
      <div class="col-md-6">
        <select
          v-model="selectedAuthorId"
          class="form-select"
          @change="handleFilter"
        >
          <option value="">All Authors</option>
          <option
            v-for="author in authors"
            :key="author.id"
            :value="author.id"
          >{{ author.name }}</option>
        </select>
      </div>
    </div>

    <!-- Loading State -->
    <LoadingSpinner v-if="loading" />

    <!-- Books Grid -->
    <div v-else-if="filteredBooks.length > 0" class="row g-4">
      <div
        v-for="book in filteredBooks"
        :key="book.id"
        class="col-md-4"
      >
        <BookCard :book="book" />
      </div>
    </div>

    <!-- Empty State -->
    <EmptyState
      v-else
      title="No books found"
      message="Try adjusting your search or filter criteria."
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useBooksStore } from '@/stores/books'
import { useAuthorsStore } from '@/stores/authors'
import BookCard from '@/components/books/BookCard.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()

const searchQuery = ref('')
const selectedAuthorId = ref('')
const loading = ref(false)

const filteredBooks = computed(() => {
  let books = booksStore.books

  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim()
    books = books.filter(book =>
      book.title.toLowerCase().includes(query)
    )
  }

  // Filter by author
  if (selectedAuthorId.value) {
    books = books.filter(book => book.authorId === parseInt(selectedAuthorId.value))
  }

  return books
})

const handleSearch = () => {
  // Search is handled reactively via computed property
}

const handleFilter = () => {
  // Filter is handled reactively via computed property
}

onMounted(async () => {
  loading.value = true
  try {
    await Promise.all([
      booksStore.fetchList(),
      authorsStore.fetchList()
    ])
  } catch (error) {
    console.error('Failed to load data:', error)
  } finally {
    loading.value = false
  }
})
</script>




