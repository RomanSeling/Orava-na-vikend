<script setup>
import { computed } from 'vue'
import { useTripStore } from '../stores/trip'
import { imageUrl } from '../data/places'
import { formatDate, formatDuration } from '../utils/dates'
import AppIcon from '../components/AppIcon.vue'
import CategoryBadge from '../components/CategoryBadge.vue'
import EmptyState from '../components/EmptyState.vue'
import FavoriteButton from '../components/FavoriteButton.vue'
import PlaceMeta from '../components/PlaceMeta.vue'
const trip = useTripStore()
const selectedDate = computed({ get: () => trip.selectedDate, set: (value) => trip.setDate(value) })
</script>
<template>
  <div class="container page-content">
    <header class="page-heading">
      <p class="eyebrow">TVÔJ DEŇ. TVOJE TEMPO.</p>
      <h1>Tak kam vyrazíme?</h1>
      <p>Poskladaj si deň zo zážitkov, na ktoré sa budeš tešiť.</p>
    </header>
    <div class="planner-layout">
      <section class="planner-main" aria-label="Plán výletu">
        <div class="date-toolbar">
          <div>
            <label class="field-label" for="selected-date">Vyber deň výletu</label
            ><input
              id="selected-date"
              v-model="selectedDate"
              type="date"
              class="input"
              min="2000-01-01"
              max="2100-12-31"
              required
            />
          </div>
          <RouterLink to="/miesta" class="button button-outline"
            ><AppIcon name="plus" :size="17" /> Pridať miesto</RouterLink
          >
        </div>
        <div
          v-if="trip.plannedDates.length"
          class="planned-dates"
          role="group"
          aria-label="Dni s naplánovanými miestami"
        >
          <span>Tvoje dni</span
          ><button
            v-for="date in trip.plannedDates"
            :key="date"
            :class="['day-chip', { selected: date === selectedDate }]"
            :aria-pressed="date === selectedDate"
            @click="trip.setDate(date)"
          >
            {{ formatDate(date, { month: 'short' }) }}<span>{{ trip.plans[date].length }}</span>
          </button>
        </div>
        <div class="day-heading">
          <h2>{{ formatDate(selectedDate, { weekday: 'long' }) }}</h2>
          <span>{{ trip.dayPlaces.length }} zastávok</span>
        </div>
        <ol v-if="trip.dayPlaces.length" class="itinerary">
          <li v-for="(place, index) in trip.dayPlaces" :key="place.id" class="itinerary-stop">
            <span class="stop-number">{{ index + 1 }}</span>
            <article class="itinerary-card">
              <RouterLink
                :to="{ name: 'place', params: { id: place.id } }"
                class="itinerary-image"
                tabindex="-1"
                aria-hidden="true"
                ><img :src="imageUrl(place.image)" :alt="place.name" width="220" height="220"
              /></RouterLink>
              <div class="itinerary-body">
                <CategoryBadge :category="place.category" />
                <h3>
                  <RouterLink :to="{ name: 'place', params: { id: place.id } }">{{
                    place.name
                  }}</RouterLink>
                </h3>
                <PlaceMeta :place="place" />
                <div class="stop-actions">
                  <button
                    class="text-button muted"
                    :aria-label="`Odstrániť z plánu: ${place.name}`"
                    @click="trip.removePlace(place.id)"
                  >
                    <AppIcon name="trash" :size="14" /> Odstrániť
                  </button>
                  <div class="reorder-buttons">
                    <button
                      class="icon-button"
                      :disabled="index === 0"
                      :aria-label="`Posunúť vyššie: ${place.name}`"
                      @click="trip.movePlace(place.id, -1)"
                    >
                      <AppIcon name="arrow-up" :size="16" /></button
                    ><button
                      class="icon-button"
                      :disabled="index === trip.dayPlaces.length - 1"
                      :aria-label="`Posunúť nižšie: ${place.name}`"
                      @click="trip.movePlace(place.id, 1)"
                    >
                      <AppIcon name="arrow-down" :size="16" />
                    </button>
                  </div>
                </div>
              </div>
              <FavoriteButton :place-id="place.id" :place-name="place.name" />
            </article>
          </li>
        </ol>
        <EmptyState
          v-else
          icon="calendar"
          title="Tento deň máš zatiaľ voľný"
          text="Nájdi si miesto, otvor pridanie do plánu a vyber tento dátum. Prvá zastávka môže byť začiatkom skvelého výletu."
          ><RouterLink to="/miesta" class="button button-primary"
            >Vybrať prvú zastávku<AppIcon name="arrow-right" :size="17" /></RouterLink
        ></EmptyState>
      </section>
      <aside class="plan-summary">
        <span class="mini-icon"><AppIcon name="compass" :size="23" /></span>
        <p class="eyebrow">PREHĽAD TVOJHO DŇA</p>
        <h2>Priestor na zážitky.</h2>
        <div class="summary-line">
          <span>Zastávky</span><strong>{{ trip.dayPlaces.length }}</strong>
        </div>
        <div class="summary-line">
          <span>Čas na návštevy</span><strong>{{ formatDuration(trip.dayDuration) }}</strong>
        </div>
        <p class="summary-note">
          Orientačný súčet návštev. Presuny, prestávky a otváracie hodiny si naplánuj osobitne.
        </p>
        <p v-if="trip.dayDuration > 480" class="inline-notice">
          Tvoj program má viac než 8 hodín bez presunov. Niektorú zastávku môžeš zaradiť na iný deň.
        </p>
        <div class="summary-divider"></div>
        <p class="saved-note">
          <AppIcon name="shield" :size="19" /><span>{{
            trip.storageError
              ? 'Ukladanie nie je dostupné.'
              : 'Automaticky uložené v tomto prehliadači.'
          }}</span>
        </p>
        <RouterLink to="/oblubene" class="text-link"
          ><AppIcon name="heart" :size="16" /> Vybrať z obľúbených</RouterLink
        >
      </aside>
    </div>
  </div>
</template>
