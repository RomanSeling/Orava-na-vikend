<script setup>
import AppIcon from './AppIcon.vue'
import { formatDuration } from '../utils/dates'
defineProps({
  place: { type: Object, required: true },
  extended: { type: Boolean, default: false },
})
</script>
<template>
  <div class="place-meta">
    <span><AppIcon name="pin" :size="15" />{{ place.location }}</span>
    <span><AppIcon name="clock" :size="15" />{{ formatDuration(place.duration) }}</span>
    <span v-if="extended"><AppIcon name="footprints" :size="15" />{{ place.difficulty }}</span>
  </div>
</template>
