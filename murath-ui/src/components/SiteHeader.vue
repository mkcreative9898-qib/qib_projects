<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'

const { company } = storeToRefs(useCatalogStore())
const route = useRoute()
const open = ref(false)

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="wrap header-bar">
      <RouterLink class="brand" to="/">
        <img src="/murath-logo.png" alt="" width="52" height="52" />
        <span>
          <strong>{{ company.shortName }}</strong>
          <small>Computer Technologies</small>
        </span>
      </RouterLink>
      <button
        type="button"
        class="menu-btn"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'Menu' }}
      </button>
      <nav id="site-nav" class="site-nav" :class="{ 'is-open': open }">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/services">Services</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
        <a class="nav-phone" :href="company.phoneHref">{{ company.phone }}</a>
      </nav>
    </div>
  </header>
</template>
