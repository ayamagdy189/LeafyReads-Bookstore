<template>
  <div class="card h-100">
    <div class="card-body text-center">
      <img
        v-if="author.avatarUrl"
        :src="author.avatarUrl"
        class="rounded-circle mb-3"
        :alt="author.name"
        style="width: 100px; height: 100px; object-fit: cover;"
      />
      <h5 class="card-title">{{ author.name }}</h5>
      <p class="card-text text-muted small">{{ truncate(author.bio, 150) }}</p>
      <router-link
        :to="{ name: 'author-detail', params: { id: author.id } }"
        class="btn btn-primary btn-sm"
      >
        View Profile
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  author: {
    type: Object,
    required: true
  }
})

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}
</script>




