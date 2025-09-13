<template>
  <div class="space-y-4">
    <div class="bg-white p-4 rounded-xl shadow border flex gap-2">
      <button @click="scope='weekly'" :class="btn(scope==='weekly')">Haftalik</button>
      <button @click="scope='monthly'" :class="btn(scope==='monthly')">Oylik</button>
      <button @click="scope='all'" :class="btn(scope==='all')">Umumiy</button>
    </div>

    <div class="bg-white rounded-xl shadow border overflow-x-auto">
      <table class="min-w-full">
        <thead>
          <tr class="text-left text-sm text-gray-500">
            <th class="p-3">#</th>
            <th class="p-3">Foydalanuvchi</th>
            <th class="p-3">Ballar</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(u, idx) in demoLeaderboard" :key="u.id" class="border-t">
            <td class="p-3">{{ idx + 1 }}</td>
            <td class="p-3 flex items-center gap-2">
              <img v-if="u.photoURL" :src="u.photoURL" class="w-8 h-8 rounded-full"/>
              <span>{{ u.name }}</span>
            </td>
            <td class="p-3 font-semibold">{{ u.score }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { query, collection, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

const demoLeaderboard = ref([
  { id: '1', name: 'Demo User', score: 250, photoURL: '' },
  { id: '2', name: 'Ekolog', score: 180, photoURL: '' },
  { id: '3', name: 'Yashil Lider', score: 120, photoURL: '' }
]);

const scope = ref('weekly');

// If using Firebase, uncomment and fix:
// const qy = query(collection(db, 'users'), orderBy('score', 'desc'));
// const { items } = useRealtimeCollection<any>('users', qy);
// const list = items as any;

const scoreOf = (u: any) => u.score ?? 0;

const btn = (active: boolean) => active
  ? 'px-3 py-1 rounded-full bg-ecoGreen text-white text-sm'
  : 'px-3 py-1 rounded-full border text-sm';
</script>
