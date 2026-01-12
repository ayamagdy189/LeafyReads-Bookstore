<template>
  <div class="container">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Manage Books</h1>
      <router-link to="/admin/books/new" class="btn btn-primary">Add New Book</router-link>
    </div>

    <LoadingSpinner v-if="loading" />

    <div v-else-if="books.length > 0" class="table-responsive">
      <table class="table table-striped table-hover">
        <thead>
          <tr>
            <th>Cover</th>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            <th>Tags</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in books" :key="book.id">
            <td>
              <img
                v-if="book.coverUrl"
                :src="book.coverUrl"
                :alt="book.title"
                style="width: 50px; height: 70px; object-fit: cover;"
                class="rounded"
              />
              <span v-else class="text-muted">No cover</span>
            </td>
            <td>{{ book.title }}</td>
            <td>{{ getAuthorName(book.authorId) }}</td>
            <td>{{ book.year || '-' }}</td>
            <td>
              <span
                v-for="tag in (book.tags || []).slice(0, 2)"
                :key="tag"
                class="badge bg-secondary me-1"
              >{{ tag }}</span>
              <span v-if="book.tags && book.tags.length > 2" class="text-muted">+{{ book.tags.length - 2 }}</span>
            </td>
            <td>
              <div class="btn-group btn-group-sm">
                <router-link
                  :to="{ name: 'book-detail', params: { id: book.id } }"
                  class="btn btn-outline-secondary"
                >View</router-link>
                <router-link
                  :to="{ name: 'admin-books-edit', params: { id: book.id } }"
                  class="btn btn-outline-secondary"
                >Edit</router-link>
                <button
                  @click="handleDelete(book.id)"
                  class="btn btn-outline-secondary"
                  :disabled="deleting === book.id"
                >
                  {{ deleting === book.id ? 'Deleting...' : 'Delete' }}
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <EmptyState
      v-else
      title="No books found"
      message="Get started by adding your first book."
    >
      <router-link to="/admin/books/new" class="btn btn-primary mt-3">Add New Book</router-link>
    </EmptyState>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBooksStore } from '@/stores/books'
import { useAuthorsStore } from '@/stores/authors'
import { useToast } from '@/composables/useToast'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()
const { success, error } = useToast()

const loading = ref(false)
const deleting = ref(null)

const books = computed(() => booksStore.books)

const getAuthorName = (authorId) => {
  const author = authorsStore.authors.find(a => a.id === authorId)
  return author ? author.name : 'Unknown'
}

const handleDelete = async (id) => {
  if (!confirm('Are you sure you want to delete this book?')) return

  deleting.value = id
  try {
    await booksStore.remove(id)
    success('Book deleted successfully')
  } catch (err) {
    error('Failed to delete book')
  } finally {
    deleting.value = null
  }
}

onMounted(async () => {
  loading.value = true
  try {
    await Promise.all([
      booksStore.fetchList(),
      authorsStore.fetchList()
    ])
  } catch (err) {
    error('Failed to load books')
  } finally {
    loading.value = false
  }
})
</script>



