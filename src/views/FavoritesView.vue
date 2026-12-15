<script setup>
import { computed, ref } from 'vue'
import { useTripStore } from '../stores/trip'
import CategoryFilter from '../components/CategoryFilter.vue'
import PlaceCard from '../components/PlaceCard.vue'
import EmptyState from '../components/EmptyState.vue'
import AppIcon from '../components/AppIcon.vue'
const trip = useTripStore()
const category = ref('all')
const results = computed(() =>
  trip.favoritePlaces.filter(
    (place) => category.value === 'all' || place.category === category.value,
  ),
)
</script>
<template>
  <div class="container page-content">
    <header class="page-heading">
      <p class="eyebrow">DOBRÉ NÁPADY SI TREBA ODLOŽIŤ</p>
      <h1>Miesta, ktoré ťa lákajú.</h1>
      <p>Tvoja zbierka malých aj veľkých výletov. Keď príde čas, pridaj ich do plánu.</p>
    </header>
    <template v-if="trip.favorites.length"
      ><CategoryFilter v-model="category" />
      <div class="results-toolbar">
        <p aria-live="polite">
          Uložených miest v kategórii: <strong>{{ results.length }}</strong>
        </p>
        <RouterLink to="/miesta" class="text-link"
          >Objaviť ďalšie<AppIcon name="arrow-right" :size="16"
        /></RouterLink>
      </div>
      <div v-if="results.length" class="cards-grid explore-grid">
        <PlaceCard v-for="place in results" :key="place.id" :place="place" />
      </div>
      <EmptyState
        v-else
        icon="heart"
        title="V tejto kategórii je zatiaľ pokoj"
        text="Pozri si všetky uložené miesta alebo objav niečo nové."
        ><button class="button button-primary" @click="category = 'all'">
          Všetky obľúbené
        </button></EmptyState
      ></template
    >
    <EmptyState
      v-else
      icon="heart"
      title="Tvoje obľúbené miesta čakajú na objavenie"
      text="Ťukni na srdiečko pri mieste, ktoré ťa zaujme. Nájdeš ho tu aj pri ďalšej návšteve v tomto prehliadači."
      ><RouterLink to="/miesta" class="button button-primary"
        >Poďme objavovať<AppIcon name="arrow-right" :size="17" /></RouterLink
    ></EmptyState>
  </div>
</template>
