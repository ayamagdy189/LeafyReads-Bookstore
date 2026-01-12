<template>
  <div class="card h-100">
    <img
      v-if="book.coverUrl"
      :src="book.coverUrl"
      class="card-img-top"
      :alt="book.title"
      style="height: 300px; object-fit: cover;"
    />
    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ book.title }}</h5>
      <p class="card-text text-muted small mb-2">
        <span v-if="book.year">{{ book.year }}</span>
        <span v-if="author"> • {{ author.name }}</span>
      </p>
      <p class="card-text flex-grow-1">{{ truncate(book.description, 70) }}</p>
      <div v-if="book.tags && book.tags.length > 0" class="mb-2">
        <span
          v-for="tag in book.tags"
          :key="tag"
          class="badge bg-secondary me-1"
        >{{ tag }}</span>
      </div>
      <router-link
        :to="{ name: 'book-detail', params: { id: book.id } }"
        class="btn btn-primary btn-sm mt-auto"
      >
        View Details
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthorsStore } from '@/stores/authors'

const props = defineProps({
  book: {
    type: Object,
    required: true
  }
})

const authorsStore = useAuthorsStore()

const author = computed(() => {
  return authorsStore.authors.find(a => a.id === props.book.authorId)
})

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}
</script>




