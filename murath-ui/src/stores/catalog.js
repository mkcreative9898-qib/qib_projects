import { defineStore } from 'pinia'
import { company, services } from '@/content/site'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    company,
    services,
  }),
  getters: {
    serviceBySlug: (state) => (slug) => state.services.find((item) => item.slug === slug),
  },
})
