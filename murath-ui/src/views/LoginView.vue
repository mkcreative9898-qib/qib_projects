<script setup>
import { reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import PageIntro from '@/components/PageIntro.vue'

const auth = useAuthStore()
const { user, status, error, isSignedIn } = storeToRefs(auth)

const form = reactive({
  username: '',
  password: '',
})
const localError = reactive({ text: '' })

auth.refresh()

async function onSubmit() {
  localError.text = ''
  const username = form.username.trim()
  const password = form.password
  if (!username || !password) {
    localError.text = 'Enter your username and password.'
    return
  }
  const ok = await auth.login(username, password)
  form.password = ''
  if (ok) form.username = ''
}

async function onLogout() {
  localError.text = ''
  await auth.logout()
}
</script>

<template>
  <div class="wrap page">
    <PageIntro
      eyebrow="Staff"
      title="Staff sign-in"
      lead="Murath Computer Technologies staff only. This page does not create accounts."
    />

    <section v-if="isSignedIn" class="login-panel contact-form" aria-live="polite">
      <h2>Signed in</h2>
      <p class="login-name">{{ user.name }}</p>
      <p class="login-username">{{ user.username }}</p>
      <p v-if="status === 'error' && error" class="alert" role="alert">{{ error }}</p>
      <button class="btn btn-primary" type="button" :disabled="status === 'sending'" @click="onLogout">
        {{ status === 'sending' ? 'Signing out…' : 'Sign out' }}
      </button>
    </section>

    <form v-else class="login-panel contact-form" @submit.prevent="onSubmit" novalidate>
      <p v-if="localError.text || (status === 'error' && error)" class="alert" role="alert">
        {{ localError.text || error }}
      </p>
      <label>
        Username or email
        <input
          v-model="form.username"
          name="username"
          type="text"
          autocomplete="username"
          required
        />
      </label>
      <label>
        Password
        <input
          v-model="form.password"
          name="password"
          type="password"
          autocomplete="current-password"
          required
        />
      </label>
      <button class="btn btn-primary" type="submit" :disabled="status === 'sending'">
        {{ status === 'sending' ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>
  </div>
</template>
