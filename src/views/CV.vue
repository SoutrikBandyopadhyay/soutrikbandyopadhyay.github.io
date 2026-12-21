<template>
  <article class="cv-page">
    <h1 class="page-title">Curriculum Vitae</h1>

    <section>
      <h2>Education</h2>
      <ul>
        <li v-for="edu in cv.education" :key="edu.degree">
          <strong>{{ edu.degree }}</strong>,
          <a :href="edu.url" target="_blank" rel="noopener">{{ edu.institutionShort }}</a>,
          {{ edu.detail }}, {{ edu.year }}
        </li>
      </ul>
    </section>

    <section>
      <h2>Research Experience</h2>
      <ul>
        <li v-for="exp in cv.experience" :key="`${exp.period}-${exp.institution}`">
          <strong>{{ exp.period }}:</strong> {{ exp.role }}, {{ exp.institution }}
          <ul>
            <li v-if="exp.supervisor">Supervisor: {{ exp.supervisor }}</li>
            <li v-for="(bullet, idx) in exp.bullets" :key="idx">{{ bullet }}</li>
          </ul>
        </li>
      </ul>
    </section>

    <section>
      <h2>Skills</h2>
      <ul>
        <li v-for="skill in cv.skills" :key="skill.category">
          <strong>{{ skill.category }}:</strong> {{ skill.items.join(', ') }}
        </li>
      </ul>
    </section>

    <section>
      <h2>Publications</h2>
      <p v-if="loading" class="status-note">Loading publications...</p>
      <p v-else-if="error" class="error-note">{{ error }}</p>
      <ul v-else>
        <li v-for="pub in publications" :key="pub.citationKey" class="cv-pub-item">
          <span v-html="formatCitationHtml(pub)"></span>
          <template v-if="pub.url">
            {{ ' ' }}<a :href="pub.url" target="_blank" rel="noopener">[{{ pub.linkLabel }}]</a>
          </template>
        </li>
      </ul>
    </section>

    <section>
      <h2>Awards and Fellowships</h2>
      <ul>
        <li v-for="award in cv.awards" :key="award.title">
          <strong>{{ award.title }}</strong><span v-if="award.detail">: {{ award.detail }}</span>
          <template v-if="award.link">
            {{ ' ' }}<a :href="award.link" target="_blank" rel="noopener">Link</a>
          </template>
        </li>
      </ul>
    </section>

    <section>
      <h2>Review Experience</h2>
      <ul>
        <li v-for="venue in cv.reviews" :key="venue">{{ venue }}</li>
      </ul>
    </section>

    <section>
      <h2>TA Experience</h2>
      <ul>
        <li v-for="item in sortedTeaching" :key="`${item.venue}-${item.title}`">
          <strong>{{ item.title }}</strong>, {{ item.role }}, <em>{{ item.venue }}</em>, {{ item.term }}
        </li>
      </ul>
    </section>

    <section>
      <h2>Volunteer Experience</h2>
      <ul>
        <li v-for="item in cv.volunteer" :key="item">{{ item }}</li>
      </ul>
    </section>

    <section>
      <h2>Positions of Responsibility</h2>
      <ul>
        <li v-for="item in cv.responsibilities" :key="item">{{ item }}</li>
      </ul>
    </section>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import cv from '@/data/cv.json'
import teaching from '@/data/teaching.json'
import { usePublications } from '@/composables/usePublications'

const { publications, loading, error, formatCitationHtml } = usePublications()

const sortedTeaching = computed(() =>
  [...teaching].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
)
</script>

<style scoped>
.cv-pub-item {
  margin-bottom: 0.55em;
}
</style>
