<template>
  <div class="flex min-h-screen flex-col">
    <PageNavbar />

    <RouterView class="grow" />

    <PageFooter />
  </div>
</template>

<script setup>
import PageFooter from './PageFooter.vue'
import PageNavbar from './PageNavbar.vue'
</script>
