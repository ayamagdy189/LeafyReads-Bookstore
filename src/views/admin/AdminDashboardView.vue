<template>
  <div class="container-fluid py-3">
    <div class="row g-3">
      <!-- Sidebar -->
      <aside class="col-lg-2 d-none d-lg-block">
        <div class="card h-100" style="position: sticky; top: 16px;">
          <div class="card-body">
            <div class="d-flex align-items-center mb-4">
              <div class="rounded-circle me-2" style="width: 40px; height: 40px; background: var(--primary-lightest); display: inline-flex; align-items: center; justify-content: center;">
                <i class="bi bi-book-fill" style="font-size: 1.2rem; color: var(--primary-color);"></i>
              </div>
              <div class="fw-semibold">Admin</div>
            </div>
            <nav class="nav flex-column gap-1">
              <router-link to="/admin" class="nav-link px-0">Dashboard</router-link>
              <router-link to="/admin/books" class="nav-link px-0">Books</router-link>
              <router-link to="/admin/authors" class="nav-link px-0">Authors</router-link>
              <router-link to="/books" class="nav-link px-0">Public Catalog</router-link>
              <router-link to="/authors" class="nav-link px-0">Public Authors</router-link>
            </nav>
            <hr/>
            <div class="small text-muted">Settings</div>
            <div class="small">Theme • Notifications</div>
          </div>
        </div>
      </aside>

      <!-- Main -->
      <main class="col-12 col-lg-10">
        <!-- Topbar -->
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h1 class="h4 mb-0">Dashboard</h1>
          <div class="d-none d-md-flex align-items-center gap-2">
            <input 
              v-model="searchQuery" 
              @input="handleSearch"
              @keyup.enter="performSearch"
              class="form-control" 
              placeholder="Search books and authors..." 
              style="max-width: 260px;" 
            />
            <button @click="performSearch" class="btn btn-outline-secondary btn-sm">Search</button>
          </div>
        </div>

        <!-- Search Results -->
        <div v-if="searchQuery && searchResults.length > 0" class="card mb-3">
          <div class="card-header">
            <h5 class="mb-0">Search Results ({{ searchResults.length }})</h5>
          </div>
          <div class="card-body">
            <div class="row g-3">
              <div v-for="result in searchResults" :key="result.id" class="col-md-6">
                <router-link 
                  :to="result.type === 'book' ? { name: 'book-detail', params: { id: result.id } } : { name: 'author-detail', params: { id: result.id } }"
                  class="text-decoration-none d-block"
                  style="color: inherit;"
                >
                  <div class="card h-100" style="cursor: pointer; transition: all 0.3s ease;" @mouseenter="$event.currentTarget.style.transform = 'translateY(-4px)'; $event.currentTarget.style.boxShadow = 'var(--shadow-md)'" @mouseleave="$event.currentTarget.style.transform = 'translateY(0)'; $event.currentTarget.style.boxShadow = 'var(--shadow-sm)'">
                    <div class="card-body d-flex align-items-start gap-3">
                      <img 
                        v-if="result.coverUrl || result.avatarUrl" 
                        :src="result.coverUrl || result.avatarUrl" 
                        :alt="result.title || result.name"
                        style="width: 60px; height: 80px; object-fit: cover; border-radius: 8px;"
                      />
                      <div class="flex-grow-1">
                        <h6 class="mb-1" style="color: var(--text-primary);">
                          {{ result.title || result.name }}
                        </h6>
                        <p class="text-muted small mb-1" v-if="result.type === 'book'">
                          {{ getAuthorName(result.authorId) }} • {{ result.year }}
                        </p>
                        <p class="text-muted small mb-2" v-if="result.bio">
                          {{ truncate(result.bio, 80) }}
                        </p>
                        <span class="badge bg-secondary">{{ result.type === 'book' ? 'Book' : 'Author' }}</span>
                      </div>
                    </div>
                  </div>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <div v-if="searchQuery && searchResults.length === 0" class="alert alert-info mb-3">
          No results found for "{{ searchQuery }}"
        </div>

        <!-- KPI cards -->
        <div class="row g-3 mb-3">
          <div class="col-md-4">
            <div class="card h-100">
              <div class="card-body">
                <div class="text-muted small">Books in Catalog</div>
                <div class="d-flex align-items-end justify-content-between">
                  <div class="display-6 fw-bold" style="color: var(--primary-color);">{{ booksCount }}</div>
                  <div class="rounded px-2 py-1 small" style="background: var(--primary-lightest); color: var(--text-secondary);">This month</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card h-100">
              <div class="card-body">
                <div class="text-muted small">Active Authors</div>
                <div class="d-flex align-items-end justify-content-between">
                  <div class="display-6 fw-bold" style="color: var(--primary-color);">{{ authorsCount }}</div>
                  <div class="rounded px-2 py-1 small" style="background: var(--primary-lightest); color: var(--text-secondary);">Updated</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card h-100">
              <div class="card-body">
                <div class="text-muted small">Tags & Genres</div>
                <div class="d-flex align-items-end justify-content-between">
                  <div class="display-6 fw-bold" style="color: var(--primary-color);">{{ genresCount }}</div>
                  <div class="rounded px-2 py-1 small" style="background: var(--primary-lightest); color: var(--text-secondary);">Catalog</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Charts row -->
        <div class="row g-3 mb-3">
          <div class="col-lg-8">
            <div class="card h-100">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <div class="fw-semibold">Reading Interest</div>
                  <div class="small text-muted">Show: This month</div>
                </div>
                <!-- lightweight SVG line chart placeholder -->
                <svg viewBox="0 0 600 180" style="width: 100%; height: 180px;">
                  <polyline :points="linePoints" fill="none" :stroke="getCssVar('--primary-color')" stroke-width="3" />
                  <g v-for="p in lineDots" :key="p.x">
                    <circle :cx="p.x" :cy="p.y" r="4" :fill="getCssVar('--primary-color')" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="card h-100 text-center">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <div class="fw-semibold">Available Stock Value</div>
                  <div class="small text-muted">This month</div>
                </div>
                <!-- donut placeholder -->
                <div class="d-flex justify-content-center align-items-center" style="height: 180px;">
                  <svg viewBox="0 0 120 120" style="width: 180px; height: 180px;">
                    <circle cx="60" cy="60" r="42" stroke="var(--primary-light)" stroke-width="14" fill="none" stroke-dasharray="250 100" stroke-linecap="round" />
                    <circle cx="60" cy="60" r="42" stroke="#8ecae6" stroke-width="14" fill="none" stroke-dasharray="140 210" stroke-linecap="round" transform="rotate(120 60 60)"/>
                    <circle cx="60" cy="60" r="26" fill="white" />
                    <text x="60" y="66" text-anchor="middle" font-size="16" fill="var(--text-primary)">$452</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Table and bars -->
        <div class="row g-3 mb-3">
          <div class="col-lg-8">
            <div class="card h-100">
              <div class="card-body">
                <div class="fw-semibold mb-2">Top Categories</div>
                <div class="table-responsive">
                  <table class="table align-middle">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>2019</th>
                        <th>2020</th>
                        <th>2021</th>
                        <th>2022</th>
                        <th>2023</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in categoryRows" :key="row.name">
                        <td>{{ row.name }}</td>
                        <td>{{ row.y1 }}</td>
                        <td>{{ row.y2 }}</td>
                        <td>{{ row.y3 }}</td>
                        <td>{{ row.y4 }}</td>
                        <td>{{ row.y5 }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-2 small text-muted">
                  <div>Rows per page: 5</div>
                  <div>1–5 of 10</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="card h-100">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <div class="fw-semibold">Weekly Activity</div>
                  <div class="small text-muted">Show: Weekly</div>
                </div>
                <!-- bar chart placeholder -->
                <div class="d-flex align-items-end justify-content-between" style="height: 180px;">
                  <div v-for="(bar, idx) in bars" :key="idx" class="d-flex flex-column justify-content-end align-items-center" style="width: 12%;">
                    <div :style="{height: bar.low + 'px', background: 'var(--primary-lightest)', width: '60%', borderRadius: '8px'}"></div>
                    <div :style="{height: bar.high + 'px', background: 'var(--primary-color)', width: '60%', borderRadius: '8px', marginTop: '6px'}"></div>
                    <div class="small text-muted mt-2">{{ bar.label }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick actions -->
        <div class="card">
          <div class="card-header">
            <h5 class="mb-0">Quick Actions</h5>
          </div>
          <div class="card-body">
            <div class="d-flex gap-2 flex-wrap">
              <router-link to="/admin/books/new" class="btn btn-primary">Add New Book</router-link>
              <router-link to="/admin/authors/new" class="btn btn-outline-secondary">Add New Author</router-link>
              <router-link to="/admin/books" class="btn btn-outline-secondary">Manage Books</router-link>
              <router-link to="/admin/authors" class="btn btn-outline-secondary">Manage Authors</router-link>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { useAuthorsStore } from '@/stores/authors'

const router = useRouter()
const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()

const booksCount = ref(0)
const authorsCount = ref(0)
const genresCount = ref(12)
const searchQuery = ref('')
const searchResults = ref([])

// simple line points for svg
const months = ['Jan','Feb','Mar','Apr','May','Jun']
const values = ref([20, 35, 25, 70, 55, 30])
const linePoints = ref('')
const lineDots = ref([])

const getCssVar = (name) => {
  if (typeof window === 'undefined') return '#aaa'
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#D39D55'
}

const getAuthorName = (authorId) => {
  const author = authorsStore.authors.find(a => a.id === authorId)
  return author ? author.name : 'Unknown'
}

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

const handleSearch = () => {
  if (!searchQuery.value.trim()) {
    searchResults.value = []
    return
  }
  performSearch()
}

const performSearch = () => {
  const query = searchQuery.value.toLowerCase().trim()
  if (!query) {
    searchResults.value = []
    return
  }

  const results = []

  // Search in books
  booksStore.books.forEach(book => {
    if (
      book.title?.toLowerCase().includes(query) ||
      book.description?.toLowerCase().includes(query) ||
      book.tags?.some(tag => tag.toLowerCase().includes(query))
    ) {
      results.push({
        ...book,
        type: 'book'
      })
    }
  })

  // Search in authors
  authorsStore.authors.forEach(author => {
    if (
      author.name?.toLowerCase().includes(query) ||
      author.bio?.toLowerCase().includes(query)
    ) {
      results.push({
        ...author,
        type: 'author'
      })
    }
  })

  searchResults.value = results
}

const categoryRows = ref([
  { name: 'Fiction', y1: 262, y2: 160, y3: 230, y4: 650, y5: 720 },
  { name: 'Non‑Fiction', y1: 159, y2: 452, y3: 24, y4: 4, y5: 452 },
  { name: 'Children', y1: 237, y2: 9, y3: 37, y4: 452, y5: 140 },
  { name: 'Sci‑Fi', y1: 356, y2: 16, y3: 49, y4: 510, y5: 450 },
  { name: 'Self‑Help', y1: 452, y2: 25, y3: 510, y4: 4.9, y5: '22%' }
])

const bars = ref([
  { label: 'Mon', low: 30, high: 80 },
  { label: 'Tue', low: 45, high: 100 },
  { label: 'Wed', low: 35, high: 120 },
  { label: 'Thu', low: 50, high: 130 },
  { label: 'Fri', low: 40, high: 140 },
  { label: 'Sat', low: 25, high: 110 },
  { label: 'Sun', low: 20, high: 100 }
])

onMounted(async () => {
  try {
    await Promise.all([
      booksStore.fetchList(),
      authorsStore.fetchList()
    ])
    booksCount.value = booksStore.books.length
    authorsCount.value = authorsStore.authors.length

    // build svg points
    const w = 600, h = 160, top = 10, bottom = 150
    const step = w / (months.length - 1)
    const maxV = Math.max(...values.value, 100)
    const pts = []
    const dots = []
    values.value.forEach((v, i) => {
      const x = i * step
      const y = bottom - (v / maxV) * (bottom - top)
      pts.push(`${x},${y}`)
      dots.push({ x, y })
    })
    linePoints.value = pts.join(' ')
    lineDots.value = dots
  } catch (error) {
    console.error('Failed to load dashboard data:', error)
  }
})
</script>

<style scoped>
/* Sidebar navigation links - dark brown color */
.card .nav-link {
  color: var(--text-primary) !important;
  transition: all 0.3s ease;
}

.card .nav-link:hover {
  color: var(--primary-color) !important;
  background: var(--primary-lightest);
  border-radius: 8px;
  padding-left: 0.5rem !important;
}

.card .nav-link.router-link-active,
.card .nav-link.router-link-exact-active {
  color: var(--primary-color) !important;
  font-weight: 600;
  background: var(--primary-lightest);
  border-radius: 8px;
  padding-left: 0.5rem !important;
}
</style>



