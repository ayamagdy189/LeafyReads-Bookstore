<template>
  <div class="container">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Authors</h1>
    </div>

    <!-- Search -->
    <div class="row mb-4">
      <div class="col-md-6">
        <input
          v-model="searchQuery"
          type="text"
          class="form-control"
          placeholder="Search by name..."
          @input="handleSearch"
        />
      </div>
    </div>

    <!-- Loading State -->
    <LoadingSpinner v-if="loading" />

    <!-- Authors Grid -->
    <div v-else-if="filteredAuthors.length > 0" class="row g-4">
      <div
        v-for="author in filteredAuthors"
        :key="author.id"
        class="col-md-4"
      >
        <AuthorCard :author="author" />
      </div>
    </div>

    <!-- Empty State -->
    <EmptyState
      v-else
      title="No authors found"
      message="Try adjusting your search criteria."
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthorsStore } from '@/stores/authors'
import AuthorCard from '@/components/authors/AuthorCard.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const authorsStore = useAuthorsStore()

const searchQuery = ref('')
const loading = ref(false)

const filteredAuthors = computed(() => {
  let authors = authorsStore.authors

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim()
    authors = authors.filter(author =>
      author.name.toLowerCase().includes(query)
    )
  }

  return authors
})

const handleSearch = () => {
  // Search is handled reactively via computed property
}

onMounted(async () => {
  loading.value = true
  try {
    await authorsStore.fetchList()
  } catch (error) {
    console.error('Failed to load authors:', error)
  } finally {
    loading.value = false
  }
})
</script>




