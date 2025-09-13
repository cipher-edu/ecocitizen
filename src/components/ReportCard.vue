<template>
  <div class="bg-white rounded-xl p-3 shadow-sm border border-ecoGray">
    <div class="flex items-center justify-between mb-2">
      <UserAvatar :name="userName" :photoURL="userPhoto" :subtitle="dateText" />
      <span class="text-xs px-2 py-1 rounded-full bg-ecoGray text-ecoDark">{{ category || 'Umumiy' }}</span>
    </div>
    <div v-if="imageURL" class="mb-2">
      <img :src="imageURL" class="w-full h-48 object-cover rounded-lg" />
    </div>
    <p class="text-sm text-ecoDark">{{ description }}</p>
    <div class="mt-2 space-y-1">
      <div class="text-xs text-gray-500" v-if="location">
        📍 {{ location }}
      </div>
      <div class="flex items-center gap-2" v-if="score">
        <span class="text-xs bg-ecoGreen text-white px-2 py-1 rounded-full">
          🏆 {{ score }} ball
        </span>
        <span class="text-xs" :class="severityClass">
          {{ severityText }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import UserAvatar from './UserAvatar.vue';

import { computed } from 'vue';

const props = defineProps<{
  userName?: string;
  userPhoto?: string;
  dateText?: string;
  category?: string;
  imageURL?: string;
  description: string;
  location?: string;
  score?: number;
  severity?: 'past' | 'o\'rta' | 'yuqori';
}>();

const severityClass = computed(() => {
  switch (props.severity) {
    case 'yuqori': return 'text-red-600 bg-red-100 px-2 py-1 rounded text-xs';
    case 'o\'rta': return 'text-yellow-600 bg-yellow-100 px-2 py-1 rounded text-xs';
    case 'past': return 'text-green-600 bg-green-100 px-2 py-1 rounded text-xs';
    default: return 'text-gray-600 text-xs';
  }
});

const severityText = computed(() => {
  switch (props.severity) {
    case 'yuqori': return '🔴 Jiddiy';
    case 'o\'rta': return '🟡 O\'rtacha';
    case 'past': return '🟢 Past';
    default: return '';
  }
});
</script>
