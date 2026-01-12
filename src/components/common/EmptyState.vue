<template>
  <div class="text-center py-5">
    <div class="mb-3">
      <i class="bi bi-inbox" style="font-size: 4rem; color: var(--text-muted);"></i>
    </div>
    <h4 class="text-muted">{{ title }}</h4>
    <p class="text-muted">{{ message }}</p>
    <slot></slot>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'No items found'
  },
  message: {
    type: String,
    default: 'There are no items to display.'
  }
})
</script>




