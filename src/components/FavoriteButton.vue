<script setup>
import { computed } from 'vue'
import { useTripStore } from '../stores/trip'
import AppIcon from './AppIcon.vue'
const props = defineProps({
  placeId: { type: String, required: true },
  placeName: { type: String, required: true },
})
const trip = useTripStore()
const isFavorite = computed(() => trip.favorites.includes(props.placeId))
</script>
<template>
  <button
    :class="['favorite-button', { selected: isFavorite }]"
    :aria-pressed="isFavorite"
    :aria-label="`${isFavorite ? 'Odobrať z obľúbených' : 'Pridať medzi obľúbené'}: ${placeName}`"
    @click="trip.toggleFavorite(placeId)"
  >
    <AppIcon name="heart" :size="19" />
  </button>
</template>
