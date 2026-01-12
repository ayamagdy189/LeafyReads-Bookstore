import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authorsAPI } from '@/services/api'

export const useAuthorsStore = defineStore('authors', () => {
  const authors = ref([])
  const currentAuthor = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchList = async (params = {}) => {
    loading.value = true
    error.value = null
    try {
      const defaultParams = { _sort: 'id', _order: 'desc' }
      const response = await authorsAPI.getAll({ ...defaultParams, ...params })
      authors.value = response.data || []
      return authors.value
    } catch (err) {
      error.value = err.message || 'Failed to fetch authors'
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchById = async (id) => {
    loading.value = true
    error.value = null
    try {
      const response = await authorsAPI.getById(id)
      currentAuthor.value = response.data
      return currentAuthor.value
    } catch (err) {
      error.value = err.message || 'Failed to fetch author'
      throw err
    } finally {
      loading.value = false
    }
  }

  const create = async (authorData) => {
    loading.value = true
    error.value = null
    try {
      const response = await authorsAPI.create(authorData)
      authors.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = err.message || 'Failed to create author'
      throw err
    } finally {
      loading.value = false
    }
  }

  const update = async (id, authorData) => {
    loading.value = true
    error.value = null
    try {
      const response = await authorsAPI.update(id, authorData)
      const index = authors.value.findIndex(a => a.id === id)
      if (index > -1) {
        authors.value[index] = response.data
      }
      if (currentAuthor.value?.id === id) {
        currentAuthor.value = response.data
      }
      return response.data
    } catch (err) {
      error.value = err.message || 'Failed to update author'
      throw err
    } finally {
      loading.value = false
    }
  }

  const remove = async (id) => {
    loading.value = true
    error.value = null
    try {
      await authorsAPI.delete(id)
      authors.value = authors.value.filter(a => a.id !== id)
      if (currentAuthor.value?.id === id) {
        currentAuthor.value = null
      }
    } catch (err) {
      error.value = err.message || 'Failed to delete author'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    authors,
    currentAuthor,
    loading,
    error,
    fetchList,
    fetchById,
    create,
    update,
    remove
  }
})



