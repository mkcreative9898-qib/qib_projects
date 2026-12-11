<script setup>
import { reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import { useInquiryStore } from '@/stores/inquiry'

const route = useRoute()
const { services } = storeToRefs(useCatalogStore())
const inquiry = useInquiryStore()
const { status, error } = storeToRefs(inquiry)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
})

const localError = reactive({ text: '' })

function applyServiceQuery(value) {
  if (typeof value === 'string' && services.value.some((item) => item.slug === value)) {
    form.service = value
  }
}

watch(() => route.query.service, applyServiceQuery, { immediate: true })

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.message = ''
  applyServiceQuery(route.query.service)
  if (!route.query.service) form.service = ''
}

async function onSubmit() {
  localError.text = ''
  const name = form.name.trim()
  const email = form.email.trim()
  const message = form.message.trim()
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  if (!name || !emailOk || !message) {
    inquiry.reset()
    localError.text = 'Enter your name, a valid email address, and a message.'
    return
  }

  const payload = { name, email, message }
  const phone = form.phone.trim()
  if (phone) payload.phone = phone
  if (form.service) payload.service = form.service

  const ok = await inquiry.submit(payload)

  if (ok) resetForm()
}

function sendAnother() {
  inquiry.reset()
  localError.text = ''
}
</script>

<template>
  <form class="contact-form" @submit.prevent="onSubmit" novalidate>
    <div v-if="status === 'sent'" class="alert alert-ok" role="status">
      <p>Your inquiry has been sent. We will reply using the email or phone number you gave us.</p>
      <button type="button" class="btn btn-ghost" @click="sendAnother">Send another inquiry</button>
    </div>

    <template v-else>
      <p v-if="localError.text || (status === 'error' && error)" class="alert" role="alert">
        {{ localError.text || error }}
      </p>

      <label>
        Name
        <input v-model="form.name" name="name" type="text" autocomplete="name" required />
      </label>
      <label>
        Email
        <input v-model="form.email" name="email" type="email" autocomplete="email" required />
      </label>
      <label>
        Phone <span class="optional">(optional)</span>
        <input v-model="form.phone" name="phone" type="tel" autocomplete="tel" />
      </label>
      <label>
        Service <span class="optional">(optional)</span>
        <select v-model="form.service" name="service">
          <option value="">General inquiry</option>
          <option v-for="service in services" :key="service.slug" :value="service.slug">
            {{ service.title }}
          </option>
        </select>
      </label>
      <label>
        Message
        <textarea v-model="form.message" name="message" rows="6" required />
      </label>
      <button class="btn btn-primary" type="submit" :disabled="status === 'sending'">
        {{ status === 'sending' ? 'Sending…' : 'Send inquiry' }}
      </button>
    </template>
  </form>
</template>
