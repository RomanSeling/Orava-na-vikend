<script setup>
import AppIcon from './AppIcon.vue'
</script>
<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <RouterLink to="/" class="footer-brand"
        ><AppIcon name="mountain" :size="25" /> Orava na Víkend</RouterLink
      >
      <span>Za zážitkami nemusíš ísť ďaleko.</span>
      <RouterLink to="/o-projekte"
        >O projekte a zdroje <AppIcon name="arrow-right" :size="15"
      /></RouterLink>
    </div>
  </footer>
</template>
