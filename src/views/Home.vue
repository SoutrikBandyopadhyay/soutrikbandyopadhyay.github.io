<template>
  <article class="home-page">
    <h1 class="page-title">{{ site.home.title }}</h1>

    <section class="intro">
      <p v-for="(paragraph, idx) in site.home.intro" :key="idx" v-html="paragraph"></p>
      <p>You can find my CV <RouterLink to="/cv">here</RouterLink>.</p>
    </section>

    <section>
      <h2>Research Interests</h2>
      <ul>
        <li v-for="interest in site.home.researchInterests" :key="interest">
          {{ interest }}
        </li>
      </ul>
    </section>

    <section>
      <h2>Education</h2>
      <ul>
        <li v-for="edu in cv.education" :key="edu.degree">
          {{ edu.degree }},
          <a :href="edu.url" target="_blank" rel="noopener">{{ edu.institutionShort }}</a>,
          {{ edu.detail }}, {{ edu.year }}
        </li>
      </ul>
    </section>

    <section v-if="selectedPublications.length">
      <h2>Selected Publications</h2>
      <ul class="selected-pubs">
        <li v-for="pub in selectedPublications" :key="pub.citationKey">
          <span v-html="formatCitationHtml(pub)"></span>
          <template v-if="pub.url">
            {{ ' ' }}<a :href="pub.url" target="_blank" rel="noopener">[{{ pub.linkLabel }}]</a>
          </template>
        </li>
      </ul>
      <p><RouterLink to="/publications">View all publications</RouterLink></p>
    </section>

    <section v-if="site.home.news?.length">
      <h2>Recent Activity</h2>
      <ul>
        <li v-for="(item, idx) in site.home.news" :key="idx">
          <strong>{{ item.year }}:</strong> <span v-html="item.text"></span>
        </li>
      </ul>
    </section>

    <section>
      <h2>Contact Details</h2>
      <ul>
        <li>
          Email:
          <a :href="`mailto:${site.author.email}`">{{ site.author.email }}</a>
        </li>
        <li>{{ site.author.location }}</li>
      </ul>
    </section>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import site from '@/data/site.json'
import cv from '@/data/cv.json'
import { usePublications } from '@/composables/usePublications'

const { getByKeys, formatCitationHtml } = usePublications()
const selectedPublications = computed(() => getByKeys(site.home.selectedPubKeys))
</script>

<style scoped>
.selected-pubs li {
  margin-bottom: 0.65em;
}
</style>
