<script setup>
import AppIcon from './AppIcon.vue'
defineProps({
  icon: { type: String, default: 'compass' },
  title: { type: String, required: true },
  text: { type: String, required: true },
})
</script>
<template>
  <div class="empty-state">
    <span class="empty-icon"><AppIcon :name="icon" :size="30" /></span>
    <h2>{{ title }}</h2>
    <p>{{ text }}</p>
    <slot />
  </div>
</template>
