<template>
  <header class="masthead">
    <div class="masthead__inner">
      <nav class="masthead__nav" aria-label="Primary navigation">
        <div class="masthead__brand">
          <RouterLink to="/" class="site-title" @click="closeMenu">
            {{ site.title }}
          </RouterLink>
        </div>

        <ul class="masthead__links">
          <li v-for="item in site.nav" :key="item.to" class="masthead__item">
            <RouterLink :to="item.to" class="masthead__link" active-class="is-active">
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>

        <div class="masthead__actions">
          <ThemeToggle />
          <button
            type="button"
            class="menu-toggle"
            :aria-expanded="menuOpen"
            aria-label="Toggle navigation menu"
            @click="menuOpen = !menuOpen"
          >
            <Icon :icon="menuOpen ? 'mdi:close' : 'mdi:menu'" width="22" height="22" />
          </button>
        </div>
      </nav>

      <ul v-if="menuOpen" class="masthead__mobile-menu">
        <li v-for="item in site.nav" :key="item.to">
          <RouterLink
            :to="item.to"
            class="masthead__mobile-link"
            active-class="is-active"
            @click="closeMenu"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import site from '@/data/site.json'

const menuOpen = ref(false)
const closeMenu = () => {
  menuOpen.value = false
}
</script>

<style scoped>
.masthead {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--masthead-bg);
  border-bottom: 1px solid var(--border);
  transition: background-color var(--transition), border-color var(--transition);
}

.masthead__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0.85em 1.25em;
  position: relative;
}

.masthead__nav {
  display: flex;
  align-items: center;
  gap: 1.5em;
}

.masthead__brand {
  flex: 0 0 auto;
}

.site-title {
  color: var(--masthead-link);
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  white-space: nowrap;
}

.site-title:hover {
  color: var(--masthead-link-hover);
}

.masthead__links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 1.5em;
  flex: 1 1 auto;
}

.masthead__item {
  margin: 0;
}

.masthead__link {
  position: relative;
  display: block;
  padding: 0.35em 0;
  color: var(--masthead-link);
  text-decoration: none;
  white-space: nowrap;
  font-size: 0.95rem;
}

.masthead__link::before {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  width: 100%;
  background: var(--masthead-underline);
  transform: scaleX(0);
  transition: transform var(--transition);
}

.masthead__link:hover,
.masthead__link.is-active {
  color: var(--masthead-link-hover);
}

.masthead__link:hover::before,
.masthead__link.is-active::before {
  transform: scaleX(1);
}

.masthead__actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.5em;
}

.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: transparent;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  color: var(--masthead-link);
  cursor: pointer;
}

.menu-toggle:hover {
  color: var(--masthead-link-hover);
  border-color: var(--link);
}

.masthead__mobile-menu {
  display: none;
}

@media (max-width: 720px) {
  .masthead__links {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .masthead__mobile-menu {
    display: block;
    list-style: none;
    margin: 0.75em 0 0;
    padding: 0.25em 0;
    border-top: 1px solid var(--border);
  }

  .masthead__mobile-menu li {
    margin: 0;
  }

  .masthead__mobile-link {
    display: block;
    padding: 0.55em 0.25em;
    color: var(--masthead-link);
    text-decoration: none;
    font-size: 0.95rem;
    border-bottom: 1px solid var(--border);
  }

  .masthead__mobile-menu li:last-child .masthead__mobile-link {
    border-bottom: none;
  }

  .masthead__mobile-link:hover,
  .masthead__mobile-link.is-active {
    color: var(--link);
    font-weight: 600;
  }
}
</style>
