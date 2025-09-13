<template>
  <div class="flex items-center gap-2">
    <img v-if="photoURL" :src="photoURL" class="w-8 h-8 rounded-full object-cover" />
    <div v-else class="w-8 h-8 rounded-full bg-ecoGray"></div>
    <div class="text-sm">
      <div class="font-medium">{{ name || 'Eco User' }}</div>
      <div class="text-xs text-gray-500">{{ subtitle }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ name?: string; photoURL?: string; subtitle?: string }>();
</script>
