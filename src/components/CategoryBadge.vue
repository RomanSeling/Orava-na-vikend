<script setup>
import { computed } from 'vue'
import { categoryById } from '../data/places'
import AppIcon from './AppIcon.vue'
const props = defineProps({ category: { type: String, required: true } })
const data = computed(() => categoryById[props.category] || categoryById.all)
</script>
<template>
  <span :class="['category-badge', `category-${category}`]"
    ><AppIcon :name="data.icon" :size="13" />{{ data.label }}</span
  >
</template>
