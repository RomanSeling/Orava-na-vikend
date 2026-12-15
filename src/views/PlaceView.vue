<script setup>
import { computed, watch } from 'vue'
import { places, placesById, imageUrl } from '../data/places'
import credits from '../data/photo-credits.json'
import { useUiStore } from '../stores/ui'
import AppIcon from '../components/AppIcon.vue'
import CategoryBadge from '../components/CategoryBadge.vue'
import FavoriteButton from '../components/FavoriteButton.vue'
import PlaceMeta from '../components/PlaceMeta.vue'
import PlaceCard from '../components/PlaceCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
import EmptyState from '../components/EmptyState.vue'
import { formatDuration } from '../utils/dates'
const props = defineProps({ id: { type: String, required: true } })
const ui = useUiStore()
const place = computed(() => (Object.hasOwn(placesById, props.id) ? placesById[props.id] : null))
const related = computed(() =>
  places
    .filter((item) => item.id !== props.id && item.category === place.value?.category)
    .slice(0, 3),
)
const credit = computed(() => credits.find((item) => item.id === place.value?.image))
const mapUrl = computed(
  () =>
    `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${place.value?.name}, ${place.value?.location}, Slovensko`)}`,
)
watch(
  place,
  (value) => {
    if (value) document.title = `${value.name} | Orava na Víkend`
  },
  { immediate: true, flush: 'post' },
)
</script>
<template>
  <div v-if="place" class="container page-content detail-page">
    <RouterLink to="/miesta" class="back-link"
      ><AppIcon name="arrow-left" :size="17" /> Späť na objavovanie</RouterLink
    >
    <header class="detail-heading">
      <div>
        <CategoryBadge :category="place.category" />
        <h1>{{ place.name }}</h1>
        <PlaceMeta :place="place" extended />
      </div>
      <FavoriteButton :place-id="place.id" :place-name="place.name" />
    </header>
    <div class="detail-photo">
      <img :src="imageUrl(place.image)" :alt="place.name" width="1200" height="600" /><span
        ><AppIcon name="pin" :size="15" />{{ place.location }}</span
      >
    </div>
    <p v-if="credit" class="photo-credit">
      Foto: {{ credit.author }} ·
      <a :href="credit.source" target="_blank" rel="noopener noreferrer"
        >{{ credit.license }} · zdroj</a
      >
    </p>
    <div class="detail-grid">
      <article class="detail-copy">
        <p class="eyebrow">MIESTO PRE TVOJ ĎALŠÍ ZÁŽITOK</p>
        <h2>{{ place.tagline }}</h2>
        <p>{{ place.description }}</p>
        <div class="tip-box">
          <AppIcon name="info" :size="22" />
          <div>
            <h3>Predtým, než vyrazíš</h3>
            <p>{{ place.tip }}</p>
          </div>
        </div>
        <a :href="place.website" target="_blank" rel="noopener noreferrer" class="text-link"
          >Informácie u prevádzkovateľa<AppIcon name="external" :size="16"
        /></a>
      </article>
      <aside class="detail-plan-box">
        <span class="mini-icon"><AppIcon name="calendar" /></span>
        <h2>Patrí do tvojho plánu?</h2>
        <p>Vyber si deň a pridaj si túto zastávku do svojho výletu.</p>
        <div class="duration-line">
          <AppIcon name="clock" :size="18" /><span
            >Na návštevu si vyhraď<strong
              >približne {{ formatDuration(place.duration) }}</strong
            ></span
          >
        </div>
        <button class="button button-primary button-full" @click="ui.openPlanner(place.id)">
          <AppIcon name="plus" :size="18" /> Pridať do plánu</button
        ><a
          :href="mapUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="button button-outline button-full"
          ><AppIcon name="pin" :size="17" /> Vyhľadať na mape</a
        >
      </aside>
    </div>
    <section v-if="related.length" class="related-section">
      <SectionHeading
        title="Ešte kúsok inšpirácie"
        subtitle="Ďalšie miesta, ktoré by sa ti mohli páčiť."
      />
      <div class="cards-grid explore-grid">
        <PlaceCard v-for="item in related" :key="item.id" :place="item" />
      </div>
    </section>
  </div>
  <div v-else class="container page-content">
    <EmptyState
      icon="compass"
      title="Toto miesto sme nenašli"
      text="Možno si sa vydal nesprávnou cestou. V katalógu na teba čakajú ďalšie výlety."
      ><RouterLink to="/miesta" class="button button-primary"
        >Objaviť miesta</RouterLink
      ></EmptyState
    >
  </div>
</template>
