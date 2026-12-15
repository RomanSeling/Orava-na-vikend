<script setup>
import { computed, ref } from 'vue'
import { places, imageUrl } from '../data/places'
import PlaceCard from '../components/PlaceCard.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import SectionHeading from '../components/SectionHeading.vue'
import PlanPreview from '../components/PlanPreview.vue'
import AppIcon from '../components/AppIcon.vue'
const category = ref('all')
const recommendations = computed(() =>
  places
    .filter((place) =>
      category.value === 'all' ? place.featured : place.category === category.value,
    )
    .slice(0, 3),
)
</script>
<template>
  <div class="container home-page">
    <section class="hero" aria-labelledby="hero-title">
      <img
        class="hero-image"
        :src="imageUrl('hero')"
        alt="Horské hrebene a zelené doliny Západných Tatier"
        width="1800"
        height="1000"
        fetchpriority="high"
      />
      <div class="hero-shade"></div>
      <div class="hero-content">
        <p class="hero-eyebrow"><span></span> TVOJ SPRIEVODCA ORAVOU</p>
        <h1 id="hero-title">Veľké zážitky.<br />Kúsok od teba.</h1>
        <p>
          Vydaj sa tam, kde sa čas trochu spomalí.<br class="desktop-break" />
          Objav Oravu a poskladaj si víkend podľa seba.
        </p>
        <div class="hero-actions">
          <RouterLink to="/miesta" class="button button-cream"
            >Objaviť miesta<AppIcon name="arrow-right" :size="18" /></RouterLink
          ><RouterLink to="/plan" class="hero-secondary"
            ><AppIcon name="calendar" :size="18" /> Naplánovať výlet</RouterLink
          >
        </div>
      </div>
      <div class="hero-caption">
        <AppIcon name="pin" :size="15" /> Západné Tatry · výhľady, ktoré zostávajú
      </div>
      <span class="hero-index">48° – 49° N / ORAVA, SLOVENSKO</span>
    </section>
    <div class="intro-strip">
      <span><AppIcon name="tree" :size="18" /> Hory, voda aj kúsok histórie</span
      ><span><AppIcon name="compass" :size="18" /> Tipy na tvoje vlastné tempo</span
      ><span><AppIcon name="calendar" :size="18" /> Celý výlet na jednom mieste</span>
    </div>
    <section class="home-discover">
      <SectionHeading
        eyebrow="NECHAJ SA INŠPIROVAŤ"
        title="Kam ťa to tento víkend zavedie?"
        subtitle="Známe výhľady aj malé objavy. Stačí si vybrať."
      >
        <RouterLink
          :to="{ name: 'explore', query: category === 'all' ? {} : { category } }"
          class="text-link"
          >Všetky miesta<AppIcon name="arrow-right" :size="17"
        /></RouterLink>
      </SectionHeading>
      <CategoryFilter v-model="category" />
      <div class="home-grid">
        <div class="cards-grid">
          <PlaceCard v-for="place in recommendations" :key="place.id" :place="place" />
        </div>
        <PlanPreview />
      </div>
    </section>
    <section class="slow-banner">
      <div class="slow-icon"><AppIcon name="sun" :size="32" /></div>
      <div>
        <p class="eyebrow">MENEJ PONÁHĽANIA. VIAC ORAVY.</p>
        <h2>Najlepší plán? Ten tvoj.</h2>
        <p>Ulož si, čo ťa zaujme. Vyber deň. A vydaj sa za zážitkami.</p>
      </div>
      <RouterLink to="/plan" class="button button-outline"
        >Vytvoriť môj plán<AppIcon name="arrow-right" :size="17"
      /></RouterLink>
    </section>
  </div>
</template>
