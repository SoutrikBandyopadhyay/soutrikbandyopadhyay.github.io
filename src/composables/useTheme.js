import { ref } from 'vue'

const STORAGE_KEY = 'theme'
const isDark = ref(false)
let initialized = false

function applyTheme(dark) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}

export function initTheme() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved === 'dark')
  } else {
    applyTheme(window.matchMedia('(prefers-color-scheme: dark)').matches)
  }
}

export function useTheme() {
  initTheme()

  function toggleTheme() {
    const next = !isDark.value
    applyTheme(next)
    localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
  }

  return {
    isDark,
    toggleTheme,
  }
}
