<script setup>
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import PageIntro from '@/components/PageIntro.vue'

const { services } = storeToRefs(useCatalogStore())
</script>

<template>
  <div class="wrap page">
    <PageIntro
      eyebrow="Services"
      title="Work we take on"
      lead="Systems, advice, equipment, and print. Each service is delivered by Murath Computer Technologies in Dar es Salaam."
    />

    <article v-for="(service, index) in services" :key="service.slug" class="service-article">
      <p class="service-index">{{ String(index + 1).padStart(2, '0') }}</p>
      <div>
        <h2>{{ service.title }}</h2>
        <p>{{ service.detail }}</p>
        <ul>
          <li v-for="point in service.points" :key="point">{{ point }}</li>
        </ul>
        <RouterLink class="text-link" :to="{ name: 'contact', query: { service: service.slug } }">
          Ask about {{ service.title.toLowerCase() }}
        </RouterLink>
      </div>
    </article>
  </div>
</template>
