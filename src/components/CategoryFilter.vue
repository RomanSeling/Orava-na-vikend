<script setup>
import { categories } from '../data/places'
import AppIcon from './AppIcon.vue'
defineProps({ modelValue: { type: String, default: 'all' } })
defineEmits(['update:modelValue'])
</script>
<template>
  <div class="category-filters" role="group" aria-label="Filtrovať podľa kategórie">
    <button
      v-for="category in categories"
      :key="category.id"
      :class="['filter-chip', { selected: modelValue === category.id }]"
      :aria-pressed="modelValue === category.id"
      @click="$emit('update:modelValue', category.id)"
    >
      <AppIcon :name="category.icon" :size="17" />{{ category.label }}
    </button>
  </div>
</template>
