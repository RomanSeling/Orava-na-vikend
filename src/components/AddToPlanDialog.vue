<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { placesById } from '../data/places'
import { useTripStore } from '../stores/trip'
import { useUiStore } from '../stores/ui'
import { formatDate, isValidDate } from '../utils/dates'
import AppIcon from './AppIcon.vue'

const trip = useTripStore()
const ui = useUiStore()
const dialog = ref(null)
const date = ref(trip.selectedDate)
const place = computed(() => placesById[ui.plannerPlaceId])
const exists = computed(() => (trip.plans[date.value] || []).includes(ui.plannerPlaceId))

watch(
  () => ui.plannerPlaceId,
  async (id) => {
    if (id) {
      date.value = trip.selectedDate
      await nextTick()
      if (!dialog.value.open) dialog.value.showModal()
    } else if (dialog.value?.open) dialog.value.close()
  },
)

function submit() {
  if (!place.value || !isValidDate(date.value)) return
  const name = place.value.name
  if (trip.addPlace(place.value.id, date.value)) {
    ui.closePlanner()
    ui.notify(`${name} – pridané do plánu na ${formatDate(date.value)}.`)
  }
}
</script>
<template>
  <dialog
    ref="dialog"
    class="plan-dialog"
    aria-labelledby="dialog-title"
    @cancel.prevent="ui.closePlanner()"
    @close="ui.closePlanner()"
    @click="
      (event) => {
        if (event.target === dialog) ui.closePlanner()
      }
    "
  >
    <form v-if="place" @submit.prevent="submit">
      <button
        type="button"
        class="icon-button dialog-close"
        aria-label="Zavrieť výber dátumu"
        @click="ui.closePlanner()"
      >
        <AppIcon name="x" />
      </button>
      <span class="empty-icon"><AppIcon name="calendar" :size="28" /></span>
      <p class="eyebrow">ĎALŠÍ ZÁŽITOK NA OBZORE</p>
      <h2 id="dialog-title">Kedy sa sem vyberieš?</h2>
      <p class="dialog-place">{{ place.name }}</p>
      <label class="field-label" for="plan-date">Dátum výletu</label>
      <input
        id="plan-date"
        v-model="date"
        type="date"
        required
        min="2000-01-01"
        max="2100-12-31"
        class="input"
      />
      <p v-if="exists" class="inline-notice">Toto miesto už máš v pláne na vybraný deň.</p>
      <button class="button button-primary button-full" :disabled="exists || !isValidDate(date)">
        <AppIcon :name="exists ? 'check' : 'plus'" :size="18" />{{
          exists ? 'Už je v pláne' : 'Pridať do môjho plánu'
        }}
      </button>
      <button type="button" class="text-button dialog-cancel" @click="ui.closePlanner()">
        Ešte si vyberiem
      </button>
    </form>
  </dialog>
</template>
