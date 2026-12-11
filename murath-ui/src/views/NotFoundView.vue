<script setup>
import { RouterLink } from 'vue-router'
import PageIntro from '@/components/PageIntro.vue'
</script>

<template>
  <div class="wrap page">
    <PageIntro
      eyebrow="404"
      title="That page is not on this site"
      lead="The address does not match Home, Services, About, or Contact."
    />
    <RouterLink class="btn btn-primary" to="/">Back to home</RouterLink>
  </div>
</template>
