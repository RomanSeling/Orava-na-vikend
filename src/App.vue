<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import AddToPlanDialog from './components/AddToPlanDialog.vue'
import AppIcon from './components/AppIcon.vue'
import { useTripStore } from './stores/trip'
import { useUiStore } from './stores/ui'
const trip = useTripStore()
const ui = useUiStore()
</script>
<template>
  <a class="skip-link" href="#main">Preskočiť na obsah</a>
  <AppHeader />
  <div v-if="trip.storageError" class="storage-notice" role="status">
    Úložisko prehliadača nie je dostupné alebo obsahovalo neplatné dáta. Plán môžeš používať, ale
    jeho uloženie nemusí fungovať.
  </div>
  <main id="main" tabindex="-1"><RouterView /></main>
  <AppFooter />
  <AddToPlanDialog />
  <div class="toast-region" role="status" aria-live="polite" aria-atomic="true">
    <div v-if="ui.toast" class="toast">
      <AppIcon name="check" :size="18" />{{ ui.toast
      }}<button class="icon-button" aria-label="Zavrieť oznámenie" @click="ui.toast = ''">
        <AppIcon name="x" :size="17" />
      </button>
    </div>
  </div>
</template>
