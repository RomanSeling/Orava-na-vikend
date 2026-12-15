<script setup>
import { useTripStore } from '../stores/trip'
import { formatDate, formatDuration } from '../utils/dates'
import AppIcon from './AppIcon.vue'
const trip = useTripStore()
</script>
<template>
  <aside class="plan-preview">
    <div class="preview-title">
      <span class="mini-icon"><AppIcon name="calendar" /></span
      ><span>Tvoj malý únik<small>Začína dobrým plánom.</small></span>
    </div>
    <p class="preview-date">{{ formatDate(trip.selectedDate, { weekday: 'long' }) }}</p>
    <ol v-if="trip.dayPlaces.length" class="preview-stops">
      <li v-for="(place, index) in trip.dayPlaces.slice(0, 3)" :key="place.id">
        <span>{{ index + 1 }}</span>
        <div>
          {{ place.name }}<small>{{ formatDuration(place.duration) }} na návštevu</small>
        </div>
      </li>
    </ol>
    <div v-else class="preview-empty">
      <AppIcon name="compass" :size="32" />
      <p>Kam ťa to tento raz zavedie?</p>
      <span>Pridaj si miesta a poskladaj si deň podľa seba.</span>
    </div>
    <p v-if="trip.dayPlaces.length > 3" class="small-muted">
      A ďalších {{ trip.dayPlaces.length - 3 }} zastávok…
    </p>
    <RouterLink to="/plan" class="button button-primary button-full"
      >{{ trip.dayPlaces.length ? 'Otvoriť môj plán' : 'Naplánovať výlet'
      }}<AppIcon name="arrow-right" :size="17"
    /></RouterLink>
    <p class="preview-note">
      <AppIcon name="check" :size="13" /> Tvoj plán sa ukladá v tomto prehliadači.
    </p>
  </aside>
</template>
