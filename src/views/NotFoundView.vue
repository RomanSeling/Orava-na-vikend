<script setup>
import EmptyState from '../components/EmptyState.vue'
</script>
<template>
  <div class="container page-content">
    <EmptyState
      icon="compass"
      title="Táto cesta nikam nevedie"
      text="Stránka sa nenašla. Vráť sa k objavovaniu Oravy a nájdi si svoj ďalší výlet."
      ><RouterLink to="/" class="button button-primary">Späť na úvod</RouterLink></EmptyState
    >
  </div>
</template>
