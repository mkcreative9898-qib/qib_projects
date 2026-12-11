<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  service: { type: Object, required: true },
  index: { type: Number, required: true },
})
</script>

<template>
  <article class="service-card">
    <p class="service-index">{{ String(index + 1).padStart(2, '0') }}</p>
    <h3>{{ service.title }}</h3>
    <p>{{ service.summary }}</p>
    <RouterLink class="text-link" :to="{ name: 'contact', query: { service: service.slug } }">
      Discuss this service
    </RouterLink>
  </article>
</template>
