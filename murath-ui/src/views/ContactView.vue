<script setup>
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import PageIntro from '@/components/PageIntro.vue'
import ContactForm from '@/components/ContactForm.vue'

const { company } = storeToRefs(useCatalogStore())
</script>

<template>
  <div class="wrap page">
    <PageIntro
      eyebrow="Contact"
      title="Send an inquiry"
      lead="Tell us what you need. We reply by email or phone. If the form cannot reach our server, you will see that here, with the phone number and email to use instead."
    />

    <div class="contact-grid">
      <ContactForm />
      <aside class="contact-aside">
        <h2>Direct contact</h2>
        <p>Use these if you prefer not to wait on the form, or if the server cannot be reached.</p>
        <ul class="reach-list">
          <li>
            <span>Phone</span>
            <a :href="company.phoneHref">{{ company.phone }}</a>
          </li>
          <li>
            <span>Email</span>
            <a :href="company.emailHref">{{ company.email }}</a>
          </li>
          <li>
            <span>City</span>
            <strong>{{ company.city }}</strong>
          </li>
        </ul>
      </aside>
    </div>
  </div>
</template>
