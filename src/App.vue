<template>
  <Masthead />
  <div class="main-container">
    <AuthorSidebar />
    <main class="page-content">
      <RouterView />
    </main>
  </div>
  <SiteFooter />
</template>

<script setup>
import { RouterView } from 'vue-router'
import Masthead from '@/components/Masthead.vue'
import AuthorSidebar from '@/components/AuthorSidebar.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>
