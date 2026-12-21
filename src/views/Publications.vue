<template>
  <article class="publications-page">
    <h1 class="page-title">Publications</h1>

    <p v-if="scholarUrl">
      You can also find my articles on
      <a :href="scholarUrl" target="_blank" rel="noopener">my Google Scholar profile</a>.
    </p>

    <p v-if="loading" class="status-note">Loading publications...</p>
    <p v-else-if="error" class="error-note">{{ error }}</p>

    <template v-else>
      <section v-for="section in sections" :key="section.key" class="pub-section">
        <h2>{{ section.title }}</h2>

        <article
          v-for="pub in section.items"
          :key="pub.citationKey"
          class="pub-item"
        >
          <h3 class="pub-title">
            <a v-if="pub.url" :href="pub.url" target="_blank" rel="noopener">{{ pub.title }}</a>
            <span v-else>{{ pub.title }}</span>
          </h3>

          <p class="pub-meta">
            Published in <em>{{ pub.venue }}</em><span v-if="pub.year">, {{ pub.year }}</span>
          </p>

          <p class="pub-citation">
            <span v-html="formatCitationHtml(pub)"></span>
          </p>

          <div class="pub-actions">
            <a v-if="pub.url" :href="pub.url" target="_blank" rel="noopener" class="inline-btn">
              {{ pub.linkLabel }}
            </a>
            <button type="button" class="inline-btn" @click="toggleBibtex(pub.citationKey)">
              {{ openBibtexKey === pub.citationKey ? 'Hide BibTeX' : 'BibTeX' }}
            </button>
          </div>

          <pre v-if="openBibtexKey === pub.citationKey" class="pub-bibtex"><code>{{ pub.rawBibtex }}</code></pre>
        </article>
      </section>
    </template>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'
import site from '@/data/site.json'
import { usePublications } from '@/composables/usePublications'

const { grouped, loading, error, formatCitationHtml } = usePublications()
const openBibtexKey = ref(null)

const scholarUrl = computed(() =>
  site.author.links.find((l) => l.label === 'Google Scholar')?.url || ''
)

const sections = computed(() => {
  const list = [
    { key: 'journals', title: 'Journal Articles', items: grouped.value.journals },
    { key: 'conferences', title: 'Conference Papers', items: grouped.value.conferences },
    { key: 'preprints', title: 'Preprints', items: grouped.value.preprints },
    { key: 'books', title: 'Books', items: grouped.value.books },
    { key: 'patents', title: 'Patents', items: grouped.value.patents },
    { key: 'others', title: 'Other Publications', items: grouped.value.others },
  ]
  return list.filter((s) => s.items.length > 0)
})

function toggleBibtex(key) {
  openBibtexKey.value = openBibtexKey.value === key ? null : key
}
</script>

<style scoped>
.pub-item {
  margin-bottom: 1.5em;
}

.pub-title {
  margin: 0.75em 0 0.25em;
  font-size: 1.05em;
  font-weight: 700;
  line-height: 1.3;
}

.pub-meta {
  margin: 0 0 0.35em;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.pub-citation {
  margin: 0 0 0.5em;
  font-size: 0.9375rem;
  line-height: 1.45;
}

.pub-actions {
  display: flex;
  gap: 0.45em;
  align-items: center;
}

.pub-bibtex {
  margin-top: 0.6em;
  margin-bottom: 0;
}
</style>
