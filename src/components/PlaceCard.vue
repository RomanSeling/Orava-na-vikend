<script setup>
import { imageUrl } from '../data/places'
import { useUiStore } from '../stores/ui'
import FavoriteButton from './FavoriteButton.vue'
import CategoryBadge from './CategoryBadge.vue'
import PlaceMeta from './PlaceMeta.vue'
import AppIcon from './AppIcon.vue'
defineProps({ place: { type: Object, required: true } })
const ui = useUiStore()
</script>
<template>
  <article class="place-card">
    <div class="card-photo">
      <RouterLink
        :to="{ name: 'place', params: { id: place.id } }"
        :aria-label="`Detail: ${place.name}`"
        tabindex="-1"
        aria-hidden="true"
      >
        <img
          :src="imageUrl(place.image)"
          :alt="place.name"
          width="640"
          height="420"
          loading="lazy"
        />
      </RouterLink>
      <FavoriteButton :place-id="place.id" :place-name="place.name" />
      <CategoryBadge :category="place.category" />
    </div>
    <div class="card-body">
      <h3>
        <RouterLink :to="{ name: 'place', params: { id: place.id } }">{{ place.name }}</RouterLink>
      </h3>
      <PlaceMeta :place="place" />
      <div class="card-bottom">
        <span class="difficulty"><span></span>{{ place.difficulty }}</span>
        <button
          class="text-button"
          :aria-label="`Pridať do plánu: ${place.name}`"
          @click="ui.openPlanner(place.id)"
        >
          <AppIcon name="plus" :size="15" /> Do plánu
        </button>
      </div>
    </div>
  </article>
</template>
