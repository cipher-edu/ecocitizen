<template>
  <nav class="bg-white border-b border-ecoGray sticky top-0 z-10">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <span class="w-8 h-8 rounded-full bg-ecoGreen inline-block"></span>
        <span class="font-semibold text-ecoDark">EcoCitizen</span>
      </div>
      <div class="flex items-center gap-4">
        <RouterLink class="text-sm hover:text-ecoGreen" to="/">Dashboard</RouterLink>
        <RouterLink class="text-sm hover:text-ecoGreen" to="/reports">Reports</RouterLink>
        <RouterLink class="text-sm hover:text-ecoGreen" to="/leaderboard">Leaderboard</RouterLink>
        <RouterLink class="text-sm hover:text-ecoGreen" to="/marketplace">Marketplace</RouterLink>
        
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-600">
            {{ user?.displayName || user?.email || 'Demo User' }}
          </span>
          <RouterLink class="text-sm text-blue-500 hover:underline" to="/login">
            Login Demo
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { useAuth } from '../composables/useAuth';
const { user } = useAuth();
</script>
