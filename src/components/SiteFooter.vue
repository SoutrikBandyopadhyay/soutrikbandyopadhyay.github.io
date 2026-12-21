<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div v-if="site.footer?.followLinks?.length" class="footer-follow">
        <ul>
          <li class="footer-follow__label">Follow:</li>
          <li v-for="link in site.footer.followLinks" :key="link.label">
            <a :href="link.url" target="_blank" rel="noopener">
              <Icon :icon="link.icon" width="14" height="14" aria-hidden="true" />
              <span>{{ link.label }}</span>
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-copyright">
        &copy; {{ site.copyrightYear }} {{ site.name }}.
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Icon } from '@iconify/vue'
import site from '@/data/site.json'
</script>

<style scoped>
.site-footer {
  flex-shrink: 0;
  width: 100%;
  background: var(--footer-bg);
  border-top: 1px solid var(--footer-border);
  color: var(--footer-text);
  transition: background-color var(--transition), border-color var(--transition);
}

.site-footer__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 1.5em 1.25em 2em;
}

.footer-follow ul {
  list-style: none;
  margin: 0 0 0.5em;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9em;
}

.footer-follow li {
  margin: 0;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.footer-follow__label {
  font-weight: 700;
  color: var(--text-strong);
}

.footer-follow a {
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  color: inherit;
  font-weight: 700;
  text-decoration: none;
}

.footer-follow a:hover {
  color: var(--link);
  text-decoration: underline;
}

.footer-copyright {
  font-size: 0.75rem;
  color: var(--footer-text);
}
</style>
