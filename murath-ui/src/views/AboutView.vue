<script setup>
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import PageIntro from '@/components/PageIntro.vue'

const { company } = storeToRefs(useCatalogStore())
</script>

<template>
  <div class="wrap page">
    <PageIntro
      eyebrow="About"
      :title="company.name"
      :lead="company.tagline"
    />

    <div class="about-grid">
      <div class="logo-panel">
        <img
          src="/murath-logo.png"
          width="1254"
          height="1254"
          alt="Murath logo: a blue M joined with a silver C, and a small cluster of blue and silver cubes."
        />
      </div>
      <div class="prose">
        <p>
          Murath Computer Technologies is a technology company based in {{ company.city }}. We help
          organisations and individuals with systems, advice, equipment, and print.
        </p>
        <p>
          The work is practical. We learn the job, deliver something that can be used, and stay
          available when it needs attention. {{ company.tagline }}
        </p>
        <h2>What that covers</h2>
        <ul>
          <li>Design and implementing systems</li>
          <li>Technological consultations</li>
          <li>Computer supplies and maintenance</li>
          <li>Graphics design and printing</li>
        </ul>
        <h2>Where to find us</h2>
        <p>
          We work from {{ company.city }}. Call
          <a :href="company.phoneHref">{{ company.phone }}</a>
          or email
          <a :href="company.emailHref">{{ company.email }}</a>.
        </p>
        <RouterLink class="btn btn-primary" to="/contact">Contact Murath</RouterLink>
      </div>
    </div>
  </div>
</template>
