<template>
  <article class="experience-page">
    <h1 class="page-title">Experience</h1>

    <section v-for="group in groupedTeaching" :key="group.venue">
      <h2>{{ group.venue }}</h2>

      <div v-for="item in group.items" :key="`${item.venue}-${item.title}`" class="teaching-item">
        <h3 class="teaching-title">{{ item.title }}</h3>
        <p class="teaching-meta">
          {{ item.role }}, <em>{{ item.venue }}</em>, {{ item.term }}
        </p>
      </div>
    </section>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import teaching from '@/data/teaching.json'

const groupedTeaching = computed(() => {
  const sorted = [...teaching].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const byVenue = new Map()
  for (const item of sorted) {
    if (!byVenue.has(item.venue)) byVenue.set(item.venue, [])
    byVenue.get(item.venue).push(item)
  }
  return Array.from(byVenue.entries()).map(([venue, items]) => ({ venue, items }))
})
</script>

<style scoped>
.teaching-item {
  margin-bottom: 1.1em;
}

.teaching-title {
  margin: 0.6em 0 0.2em;
  font-size: 1.05em;
  font-weight: 700;
}

.teaching-meta {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--text-muted);
}
</style>
