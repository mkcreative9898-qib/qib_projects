<script setup>
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import ServiceCard from '@/components/ServiceCard.vue'

const { company, services } = storeToRefs(useCatalogStore())
</script>

<template>
  <div>
    <section class="hero">
      <div class="wrap">
        <div class="hero-frame">
          <img
            src="/murath-banner.png"
            width="1774"
            height="887"
            alt="Murath Computer Technologies banner. Solutions Today, Technology Tomorrow. Dar es Salaam. Phone 0768715167. Email info@murathtech.co.tz."
          />
        </div>
      </div>
    </section>

    <section class="band">
      <div class="wrap intro">
        <div>
          <p class="eyebrow">{{ company.city }}</p>
          <h1>{{ company.name }}</h1>
          <p class="tagline">{{ company.tagline }}</p>
          <p class="lead">
            We design and implement systems, advise on technology, supply and maintain computers,
            and produce graphics and print for people and organisations in Dar es Salaam.
          </p>
        </div>
        <div class="intro-actions">
          <RouterLink class="btn btn-primary" to="/contact">Start an inquiry</RouterLink>
          <RouterLink class="btn btn-ghost" to="/services">View services</RouterLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">What we do</p>
          <h2>Four ways we can help</h2>
        </div>
        <div class="service-grid">
          <ServiceCard
            v-for="(service, index) in services"
            :key="service.slug"
            :service="service"
            :index="index"
          />
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="wrap reach">
        <div>
          <p class="eyebrow">Reach us</p>
          <h2>Talk to the team in {{ company.city }}</h2>
          <p class="lead">
            Call, email, or send an inquiry. We work with people and organisations in
            {{ company.city }}.
          </p>
        </div>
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
      </div>
    </section>
  </div>
</template>
