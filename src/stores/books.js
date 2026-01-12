import { defineStore } from 'pinia'
import { ref } from 'vue'
import { booksAPI } from '@/services/api'

export const useBooksStore = defineStore('books', () => {
  const books = ref([])
  const currentBook = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchList = async (params = {}) => {
    loading.value = true
    error.value = null
    try {
      const defaultParams = { _sort: 'id', _order: 'desc' }
      const response = await booksAPI.getAll({ ...defaultParams, ...params })
      books.value = response.data || []
      return books.value
    } catch (err) {
      error.value = err.message || 'Failed to fetch books'
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchById = async (id) => {
    loading.value = true
    error.value = null
    try {
      const response = await booksAPI.getById(id)
      currentBook.value = response.data
      return currentBook.value
    } catch (err) {
      error.value = err.message || 'Failed to fetch book'
      throw err
    } finally {
      loading.value = false
    }
  }

  const create = async (bookData) => {
    loading.value = true
    error.value = null
    try {
      const response = await booksAPI.create(bookData)
      books.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = err.message || 'Failed to create book'
      throw err
    } finally {
      loading.value = false
    }
  }

  const update = async (id, bookData) => {
    loading.value = true
    error.value = null
    try {
      const response = await booksAPI.update(id, bookData)
      const index = books.value.findIndex(b => b.id === id)
      if (index > -1) {
        books.value[index] = response.data
      }
      if (currentBook.value?.id === id) {
        currentBook.value = response.data
      }
      return response.data
    } catch (err) {
      error.value = err.message || 'Failed to update book'
      throw err
    } finally {
      loading.value = false
    }
  }

  const remove = async (id) => {
    loading.value = true
    error.value = null
    try {
      await booksAPI.delete(id)
      books.value = books.value.filter(b => b.id !== id)
      if (currentBook.value?.id === id) {
        currentBook.value = null
      }
    } catch (err) {
      error.value = err.message || 'Failed to delete book'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    books,
    currentBook,
    loading,
    error,
    fetchList,
    fetchById,
    create,
    update,
    remove
  }
})



