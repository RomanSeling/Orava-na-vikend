<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTripStore } from '../stores/trip'
import AppIcon from './AppIcon.vue'

const trip = useTripStore()
const route = useRoute()
const isMenuOpen = ref(false)
watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" aria-label="Orava na Víkend – domov">
        <span class="brand-mark"><AppIcon name="mountain" :size="30" /></span>
        <span
          >Orava <span class="brand-light">na Víkend</span
          ><small>MALÝ ÚNIK. VEĽKÉ ZÁŽITKY.</small></span
        >
      </RouterLink>
      <button
        class="icon-button mobile-menu"
        :aria-expanded="isMenuOpen"
        aria-controls="main-nav"
        :aria-label="isMenuOpen ? 'Zavrieť navigáciu' : 'Otvoriť navigáciu'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <AppIcon :name="isMenuOpen ? 'x' : 'menu'" />
      </button>
      <nav
        id="main-nav"
        :class="['main-nav', { 'is-open': isMenuOpen }]"
        aria-label="Hlavná navigácia"
      >
        <RouterLink
          to="/"
          active-class="active"
          exact-active-class="active"
          :class="{ 'nav-home': route.path !== '/' }"
          >Domov</RouterLink
        >
        <RouterLink to="/miesta" active-class="active">Objav Oravu</RouterLink>
        <RouterLink to="/oblubene" active-class="active"
          ><AppIcon name="heart" :size="17" /> Obľúbené
          <span v-if="trip.favorites.length" class="count">{{
            trip.favorites.length
          }}</span></RouterLink
        >
        <RouterLink to="/plan" class="button button-primary nav-plan" active-class="is-current"
          ><AppIcon name="calendar" :size="18" /> Môj plán
          <span v-if="trip.totalStops" class="count count-light">{{
            trip.totalStops
          }}</span></RouterLink
        >
      </nav>
    </div>
  </header>
</template>
