<script setup>
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'

const catalog = useCatalogStore()
const { company, services } = storeToRefs(catalog)
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <img src="/murath-logo.png" alt="" width="72" height="72" />
        <p class="footer-name">{{ company.name }}</p>
        <p class="footer-tagline">{{ company.tagline }}</p>
      </div>
      <nav class="footer-links" aria-label="Services">
        <p class="footer-label">Services</p>
        <RouterLink
          v-for="service in services"
          :key="service.slug"
          :to="{ name: 'contact', query: { service: service.slug } }"
        >
          {{ service.title }}
        </RouterLink>
      </nav>
      <div class="footer-contact">
        <p class="footer-label">Contact</p>
        <a :href="company.phoneHref">{{ company.phone }}</a>
        <a :href="company.emailHref">{{ company.email }}</a>
        <p>{{ company.city }}</p>
      </div>
    </div>
    <p class="legal">© {{ year }} {{ company.name }}, {{ company.city }}.</p>
  </footer>
</template>
