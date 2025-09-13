<template>
  <div class="min-h-screen text-ecoDark">
    <!-- NavBar faqat landing sahifasi bo'lmaganda ko'rsatilsin -->
    <NavBar v-if="$route.name !== 'landing'" />
    
    <!-- Landing sahifasi uchun to'liq ekran, boshqalar uchun container -->
    <main v-if="$route.name === 'landing'" class="w-full">
      <RouterView />
    </main>
    <main v-else class="max-w-6xl mx-auto p-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import NavBar from './components/NavBar.vue';
</script>

<style scoped>
/* ...existing code... */
</style>
