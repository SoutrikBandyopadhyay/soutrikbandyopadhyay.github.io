<template>
  <aside class="author-sidebar" aria-label="Author profile">
    <div class="author-avatar">
      <img :src="author.avatar" :alt="author.name" />
    </div>

    <div class="author-content">
      <h3 class="author-name">{{ author.name }}</h3>
      <p class="author-bio">{{ author.bio }}</p>
    </div>

    <div class="author-urls-wrapper">
      <button
        type="button"
        class="follow-btn"
        :aria-expanded="linksOpen"
        @click="linksOpen = !linksOpen"
      >
        Follow
      </button>

      <ul class="author-urls" :class="{ 'is-open': linksOpen }">
        <li v-if="author.location" class="author-url-text">
          <Icon icon="mdi:map-marker" width="16" height="16" class="link-icon" aria-hidden="true" />
          <span>{{ author.location }}</span>
        </li>
        <li v-if="author.email">
          <a :href="`mailto:${author.email}`">
            <Icon icon="mdi:email" width="16" height="16" class="link-icon" aria-hidden="true" />
            <span>Email</span>
          </a>
        </li>
        <li v-for="link in author.links" :key="link.label">
          <a :href="link.url" target="_blank" rel="noopener">
            <Icon :icon="link.icon" width="16" height="16" class="link-icon" aria-hidden="true" />
            <span>{{ link.label }}</span>
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import site from '@/data/site.json'

const author = site.author
const linksOpen = ref(false)
</script>

<style scoped>
.author-sidebar {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
}

.author-avatar img {
  display: block;
  width: 175px;
  max-width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 50%;
  padding: 5px;
  border: 1px solid var(--border);
  background: var(--bg);
}

.author-content {
  width: 100%;
}

.author-name {
  margin: 0.75em 0 0.4em;
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-strong);
  line-height: 1.25;
}

.author-bio {
  margin: 0 0 1.25em;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--text-muted);
}

.author-urls-wrapper {
  width: 100%;
  position: relative;
}

.follow-btn {
  display: none;
  padding: 0.45em 0.9em;
  font-size: 0.8125rem;
  font-weight: 700;
  font-family: var(--font-sans);
  color: var(--btn-inverse-text);
  background: var(--btn-inverse-bg);
  border: 1px solid var(--btn-inverse-border);
  border-radius: var(--radius);
  cursor: pointer;
}

.follow-btn:hover {
  border-color: var(--link);
  color: var(--text-strong);
}

.author-urls {
  list-style: none;
  margin: 0;
  padding: 0;
}

.author-urls li {
  margin-bottom: 0.35em;
  font-size: 0.875rem;
  line-height: 1.4;
}

.author-url-text {
  display: flex;
  align-items: center;
  gap: 0.55em;
  padding: 2px 0;
  color: var(--text);
}

.author-urls a {
  display: flex;
  align-items: center;
  gap: 0.55em;
  padding: 2px 0;
  color: var(--text);
  text-decoration: none;
}

.author-urls a:hover {
  color: var(--link);
  text-decoration: underline;
}

.link-icon {
  flex: 0 0 auto;
  color: var(--text-muted);
}

@media (max-width: 924px) {
  .author-sidebar {
    flex-direction: row;
    align-items: center;
    gap: 0.9em;
    padding-bottom: 1em;
    border-bottom: 1px solid var(--border);
  }

  .author-avatar {
    flex: 0 0 auto;
  }

  .author-avatar img {
    width: 48px;
    padding: 0;
    border: 1px solid var(--border);
  }

  .author-content {
    flex: 1 1 auto;
    min-width: 0;
  }

  .author-name {
    margin: 0 0 0.15em;
    font-size: 0.95rem;
  }

  .author-bio {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.3;
  }

  .author-urls-wrapper {
    width: auto;
    flex: 0 0 auto;
  }

  .follow-btn {
    display: inline-block;
  }

  .author-urls {
    display: none;
    position: absolute;
    right: 0;
    top: calc(100% + 8px);
    min-width: 190px;
    padding: 0.65em 0.85em;
    background: var(--dropdown-bg);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    box-shadow: var(--dropdown-shadow);
    z-index: 30;
  }

  .author-urls.is-open {
    display: block;
  }

  .author-urls li:last-child {
    margin-bottom: 0;
  }
}
</style>
