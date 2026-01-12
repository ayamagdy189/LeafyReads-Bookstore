<template>
  <div id="app">
    <AppNavbar />
    <main>
      <router-view />
    </main>
    <AppFooter />
    <ToastContainer />
  </div>
</template>

<script setup>
import AppNavbar from './components/layout/AppNavbar.vue'
import AppFooter from './components/layout/AppFooter.vue'
import ToastContainer from './components/common/ToastContainer.vue'
</script>

<style scoped>
main {
  min-height: calc(100vh - 76px);
  /* padding: 0rem 0; */
}
</style>