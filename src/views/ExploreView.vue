<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, places } from '../data/places'
import { normalizeSearch } from '../utils/dates'
import PlaceCard from '../components/PlaceCard.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import EmptyState from '../components/EmptyState.vue'
import AppIcon from '../components/AppIcon.vue'
const route = useRoute()
const router = useRouter()
const search = ref('')
const sort = ref('recommended')
const category = computed({
  get: () =>
    categories.some((item) => item.id === route.query.category) ? route.query.category : 'all',
  set: (value) => router.replace({ query: value === 'all' ? {} : { category: value } }),
})
const results = computed(() => {
  const query = normalizeSearch(search.value)
  const filtered = places.filter(
    (place) =>
      (category.value === 'all' || place.category === category.value) &&
      normalizeSearch(`${place.name} ${place.location} ${place.tagline}`).includes(query),
  )
  if (sort.value === 'name') return filtered.sort((a, b) => a.name.localeCompare(b.name, 'sk'))
  if (sort.value === 'duration') return filtered.sort((a, b) => a.duration - b.duration)
  return filtered
})
function reset() {
  search.value = ''
  category.value = 'all'
  sort.value = 'recommended'
}
</script>
<template>
  <div class="container page-content">
    <header class="page-heading">
      <p class="eyebrow">KAŽDÝ VÝLET ZAČÍNA NÁPADOM</p>
      <h1>Objav svoju Oravu.</h1>
      <p>Na hory, za históriou alebo len tak k vode. Nájdi miesto pre svoj ďalší výlet.</p>
    </header>
    <div class="search-panel">
      <label class="search-input"
        ><AppIcon name="search" :size="21" /><span class="sr-only">Hľadať miesto alebo obec</span
        ><input v-model="search" type="search" placeholder="Kam by si sa chcel pozrieť?" /></label
      ><span class="search-hint"><AppIcon name="pin" :size="17" /> Orava, Slovensko</span>
    </div>
    <CategoryFilter v-model="category" />
    <div class="results-toolbar">
      <p aria-live="polite">
        Nájdených miest: <strong>{{ results.length }}</strong>
      </p>
      <label class="sort-label"
        >Zoradiť podľa
        <select v-model="sort">
          <option value="recommended">Odporúčania</option>
          <option value="name">Názvu A – Z</option>
          <option value="duration">Dĺžky návštevy</option>
        </select></label
      >
    </div>
    <div v-if="results.length" class="cards-grid explore-grid">
      <PlaceCard v-for="place in results" :key="place.id" :place="place" />
    </div>
    <EmptyState
      v-else
      icon="search"
      title="Tu sme nič nenašli"
      text="Skús iný názov, obec alebo kategóriu. Vyhľadávanie funguje aj bez diakritiky."
      ><button class="button button-primary" @click="reset">Zrušiť filtre</button></EmptyState
    >
    <p class="catalog-note">
      <AppIcon name="info" :size="16" /> Časy návštev sú orientačné a nezahŕňajú presuny. Prevádzku
      a podmienky si over pred cestou.
    </p>
  </div>
</template>
