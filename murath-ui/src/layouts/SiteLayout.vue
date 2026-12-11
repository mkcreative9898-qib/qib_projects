<script setup>
import { RouterView } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="site">
    <a class="skip" href="#content">Skip to content</a>
    <SiteHeader />
    <main id="content" tabindex="-1">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>
