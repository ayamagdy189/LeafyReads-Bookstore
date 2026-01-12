export const validateAuthor = (author, existingAuthors = [], isEdit = false) => {
  const errors = {}

  // Name validation
  if (!author.name || author.name.trim().length === 0) {
    errors.name = 'Name is required'
  } else if (author.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  } else if (author.name.trim().length > 60) {
    errors.name = 'Name must not exceed 60 characters'
  } else {
    // Check for duplicate names (case-insensitive)
    const trimmedName = author.name.trim().toLowerCase()
    const duplicate = existingAuthors.find(
      a => a.name.toLowerCase() === trimmedName && (!isEdit || a.id !== author.id)
    )
    if (duplicate) {
      errors.name = 'An author with this name already exists'
    }
  }

  // Bio validation
  if (author.bio) {
    if (author.bio.length > 800) {
      errors.bio = 'Bio must not exceed 800 characters'
    }
  }

  // Avatar URL validation
  if (author.avatarUrl && author.avatarUrl.trim()) {
    try {
      const url = new URL(author.avatarUrl)
      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.avatarUrl = 'Avatar URL must use HTTP or HTTPS protocol'
      }
    } catch {
      errors.avatarUrl = 'Avatar URL must be a valid URL'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const validateBook = async (book, booksAPI, authorsAPI, isEdit = false) => {
  const errors = {}

  // Title validation
  if (!book.title || book.title.trim().length === 0) {
    errors.title = 'Title is required'
  } else if (book.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters'
  } else if (book.title.trim().length > 100) {
    errors.title = 'Title must not exceed 100 characters'
  } else {
    // Check if title contains at least one letter (not just numbers)
    const hasLetters = /[a-zA-Z\u0600-\u06FF]/.test(book.title.trim())
    if (!hasLetters) {
      errors.title = 'Title must contain at least one letter (not just numbers)'
    }
  }

  // Author ID validation
  if (!book.authorId) {
    errors.authorId = 'Author is required'
  } else {
    try {
      const response = await authorsAPI.getById(book.authorId)
      if (response.status !== 200) {
        errors.authorId = 'Author does not exist'
      }
    } catch (error) {
      errors.authorId = 'Author does not exist'
    }
  }

  // Year validation
  const currentYear = new Date().getFullYear()
  if (!book.year) {
    errors.year = 'Year is required'
  } else if (isNaN(book.year) || book.year < 1800 || book.year > currentYear) {
    errors.year = `Year must be between 1800 and ${currentYear}`
  }

  // Tags validation - required
  if (!book.tags || !Array.isArray(book.tags) || book.tags.length === 0) {
    errors.tags = 'At least one tag is required'
  } else if (book.tags.length > 8) {
    errors.tags = 'Maximum 8 tags allowed'
  }

  // Cover URL validation - required
  if (!book.coverUrl || !book.coverUrl.trim()) {
    errors.coverUrl = 'Cover image is required'
  } else {
    try {
      const url = new URL(book.coverUrl)
      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.coverUrl = 'Cover URL must use HTTP or HTTPS protocol'
      }
    } catch {
      // If it's a data URL (from file upload), it's valid
      if (!book.coverUrl.startsWith('data:image/')) {
        errors.coverUrl = 'Cover URL must be a valid URL (e.g., https://example.com/image.jpg)'
      }
    }
  }

  // Description validation
  if (book.description) {
    if (book.description.length < 100) {
      errors.description = 'Description must be at least 100 characters'
    } else if (book.description.length > 2000) {
      errors.description = 'Description must not exceed 2000 characters'
    }
  } else {
    errors.description = 'Description is required and must be at least 100 characters'
  }

  // Check for duplicate title (same author) on create
  if (!isEdit && book.title && book.authorId) {
    try {
      const response = await booksAPI.getAll({ authorId: book.authorId })
      const existingBooks = response.data || []
      const duplicate = existingBooks.find(
        b => b.title.toLowerCase().trim() === book.title.toLowerCase().trim()
      )
      if (duplicate) {
        errors.title = 'A book with this title by this author already exists'
      }
    } catch (error) {
      // Ignore validation error if API fails
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const validateURL = (url) => {
  if (!url || !url.trim()) return true
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}



