<script setup>
import credits from '../data/photo-credits.json'
import AppIcon from '../components/AppIcon.vue'
</script>
<template>
  <div class="container page-content about-page">
    <header class="page-heading">
      <p class="eyebrow">Z ORAVY, PRE MALÉ DOBRODRUŽSTVÁ</p>
      <h1>O projekte.</h1>
      <p>Orava na Víkend je študentský projekt sprievodcu a osobného plánovača výletov.</p>
    </header>
    <section class="prose-panel">
      <h2>Za zážitkami nemusíš ísť ďaleko</h2>
      <p>
        Vyber si miesto, ulož si ho medzi obľúbené a pridaj ho do konkrétneho dňa. Poradie zastávok
        si upravíš vo svojom pláne. Údaje zostávajú v prehliadači na danom zariadení; po vymazaní
        jeho dát sa odstránia aj uložené plány.
      </p>
      <p>
        Opisy sú orientačné tipy na výlety. Uvedené časy nezahŕňajú dopravu ani prestávky. Pred
        návštevou si over otváracie hodiny, dostupnosť, pravidlá vstupu a aktuálne podmienky cez
        odkazy v detailoch miest.
      </p>
      <a
        href="https://github.com/RomanSeling/Orava-na-vikend"
        target="_blank"
        rel="noopener noreferrer"
        class="text-link"
        >Zdrojový kód projektu<AppIcon name="external" :size="16"
      /></a>
    </section>
    <section class="credits-section">
      <h2>Fotografie a ich autori</h2>
      <p>
        Fotografie pochádzajú z Wikimedia Commons. Lokálne sú zmenšené a prevedené do WebP; pri
        zobrazení môže byť použitý výrez. Licencia každej fotografie a pôvodný súbor sú uvedené
        nižšie.
      </p>
      <ul class="credits-list">
        <li v-for="credit in credits" :key="credit.id">
          <a :href="credit.source" target="_blank" rel="noopener noreferrer"
            >{{ credit.title.replace('File:', '') }}<AppIcon name="external" :size="14" /></a
          ><span>{{ credit.author }}</span
          ><a
            v-if="credit.licenseUrl"
            :href="credit.licenseUrl"
            target="_blank"
            rel="noopener noreferrer"
            >{{ credit.license }}</a
          ><span v-else>{{ credit.license }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
