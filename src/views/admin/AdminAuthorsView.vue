<template>
  <div class="container">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Manage Authors</h1>
      <router-link to="/admin/authors/new" class="btn btn-primary">Add New Author</router-link>
    </div>

    <LoadingSpinner v-if="loading" />

    <div v-else-if="authors.length > 0" class="table-responsive">
      <table class="table table-striped table-hover">
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Name</th>
            <th>Bio</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="author in authors" :key="author.id">
            <td>
              <img
                v-if="author.avatarUrl"
                :src="author.avatarUrl"
                :alt="author.name"
                style="width: 50px; height: 50px; object-fit: cover;"
                class="rounded-circle"
              />
              <span v-else class="text-muted">No avatar</span>
            </td>
            <td>{{ author.name }}</td>
            <td>{{ truncate(author.bio, 100) }}</td>
            <td>
              <div class="btn-group btn-group-sm">
                <router-link
                  :to="{ name: 'author-detail', params: { id: author.id } }"
                  class="btn btn-outline-secondary"
                >View</router-link>
                <router-link
                  :to="{ name: 'admin-authors-edit', params: { id: author.id } }"
                  class="btn btn-outline-secondary"
                >Edit</router-link>
                <button
                  @click="handleDelete(author.id)"
                  class="btn btn-outline-secondary"
                  :disabled="deleting === author.id"
                >
                  {{ deleting === author.id ? 'Deleting...' : 'Delete' }}
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <EmptyState
      v-else
      title="No authors found"
      message="Get started by adding your first author."
    >
      <router-link to="/admin/authors/new" class="btn btn-primary mt-3">Add New Author</router-link>
    </EmptyState>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthorsStore } from '@/stores/authors'
import { useToast } from '@/composables/useToast'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const authorsStore = useAuthorsStore()
const { success, error } = useToast()

const loading = ref(false)
const deleting = ref(null)

const authors = computed(() => authorsStore.authors)

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

const handleDelete = async (id) => {
  if (!confirm('Are you sure you want to delete this author?')) return

  deleting.value = id
  try {
    await authorsStore.remove(id)
    success('Author deleted successfully')
  } catch (err) {
    error('Failed to delete author')
  } finally {
    deleting.value = null
  }
}

onMounted(async () => {
  loading.value = true
  try {
    await authorsStore.fetchList()
  } catch (err) {
    error('Failed to load authors')
  } finally {
    loading.value = false
  }
})
</script>



