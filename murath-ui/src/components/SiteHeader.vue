<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import { useAuthStore } from '@/stores/auth'

const { company } = storeToRefs(useCatalogStore())
const auth = useAuthStore()
const { user, isSignedIn, status } = storeToRefs(auth)
const route = useRoute()
const router = useRouter()
const open = ref(false)

async function onSignOut() {
  const ok = await auth.logout()
  if (!ok) router.push({ name: 'login' })
}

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
        <RouterLink v-if="!isSignedIn" to="/login">Staff</RouterLink>
        <template v-else>
          <span class="nav-user">{{ user.name }}</span>
          <button
            type="button"
            class="nav-signout"
            :disabled="status === 'sending'"
            @click="onSignOut"
          >
            Sign out
          </button>
        </template>
        <a class="nav-phone" :href="company.phoneHref">{{ company.phone }}</a>
      </nav>
    </div>
  </header>
</template>
