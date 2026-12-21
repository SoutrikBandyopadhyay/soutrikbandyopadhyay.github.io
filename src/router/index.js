import { createRouter, createWebHistory } from 'vue-router'
import site from '@/data/site.json'
import Home from '@/views/Home.vue'
import Publications from '@/views/Publications.vue'
import Teaching from '@/views/Teaching.vue'
import CV from '@/views/CV.vue'

const routes = [
  { path: '/', name: 'home', component: Home, meta: { title: '' } },
  { path: '/publications', name: 'publications', component: Publications, meta: { title: 'Publications' } },
  { path: '/teaching', name: 'experience', component: Teaching, meta: { title: 'Experience' } },
  { path: '/experience', redirect: '/teaching' },
  { path: '/cv', name: 'cv', component: CV, meta: { title: 'CV' } },
  { path: '/resume', redirect: '/cv' },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta?.title ? `${to.meta.title} - ${site.title}` : site.title
})

export default router
