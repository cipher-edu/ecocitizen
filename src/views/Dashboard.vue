<template>
  <div class="space-y-6">
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <!-- Umumiy ballar -->
      <div class="bg-white p-4 rounded-xl shadow border">
        <div class="text-sm text-gray-500">Umumiy ballar</div>
        <div class="text-3xl font-bold">
          <span v-if="loading">...</span>
          <span v-else>{{ userDoc?.score ?? 0 }}</span>
        </div>
      </div>
      <!-- Xabarlar soni -->
      <div class="bg-white p-4 rounded-xl shadow border">
        <div class="text-sm text-gray-500">Xabarlar soni</div>
        <div class="text-3xl font-bold">
          <span v-if="loading">...</span>
          <span v-else>{{ reportCount }}</span>
        </div>
      </div>
      <!-- Medallar -->
      <div class="bg-white p-4 rounded-xl shadow border">
        <div class="text-sm text-gray-500">Medallar</div>
        <div class="text-3xl font-bold">
          <span v-if="loading">...</span>
          <span v-else>{{ userDoc?.medals ?? 0 }}</span>
        </div>
      </div>
    </section>

    <section class="bg-white p-4 rounded-xl shadow border">
      <h2 class="font-semibold mb-3">Haftalik maqsadlar</h2>
      <div class="flex items-center gap-3">
        <input v-model.number="weeklyGoal" type="number" class="border rounded-lg p-2 w-40" placeholder="Mas., 5 xabar" :disabled="loading"/>
        <button class="bg-ecoGreen text-white px-4 py-2 rounded-xl" @click="saveGoal" :disabled="loading || savingGoal">
          <span v-if="savingGoal">Saqlanmoqda...</span>
          <span v-else>Saqlash</span>
        </button>
        <div class="text-sm text-gray-500">
          Joriy: {{ userDoc?.weeklyGoal ?? 0 }} | Bajarilgan: {{ reportCountThisWeek }}
        </div>
      </div>
      <div v-if="goalError" class="text-red-600 text-sm mt-2">{{ goalError }}</div>
      <div v-if="goalSaved" class="text-ecoGreen text-sm mt-2">Maqsad saqlandi!</div>
    </section>

    <section class="bg-white p-4 rounded-xl shadow border">
      <h2 class="font-semibold mb-3">So‘nggi faoliyat</h2>
      <div v-if="loading" class="text-gray-500">Yuklanmoqda...</div>
      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ReportCard v-for="r in recentReports" :key="r.id"
          :userName="userDoc?.name" :userPhoto="userDoc?.photoURL"
          :dateText="formatDate(r.timestamp)"
          :category="r.category" :imageURL="r.imageURL" :description="r.description" :location="r.location" />
      </div>
      <div v-if="reportsError" class="text-red-600 text-sm mt-2">{{ reportsError }}</div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onSnapshot, doc, collection, query, orderBy, limit, where, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../composables/useAuth';
import { ref, onMounted } from 'vue';
import ReportCard from '../components/ReportCard.vue';

const { user } = useAuth();
const userDoc = ref<any>(null);
const recentReports = ref<any[]>([]);
const reportCount = ref(0);
const reportCountThisWeek = ref(0);
const weeklyGoal = ref<number>(0);

const loading = ref(true);
const reportsError = ref('');
const goalError = ref('');
const savingGoal = ref(false);
const goalSaved = ref(false);

onMounted(() => {
  loadDashboard();
});

function loadDashboard() {
  loading.value = true;
  reportsError.value = '';
  goalError.value = '';
  goalSaved.value = false;
  
  if (!user.value) {
    reportsError.value = 'Foydalanuvchi aniqlanmadi';
    loading.value = false;
    return;
  }

  // Demo mode: use static data instead of Firebase
  if (user.value.uid === 'demo-user-123') {
    // Static demo data
    userDoc.value = {
      id: 'demo-user-123',
      name: 'Demo User',
      email: 'demo@ecocitizen.com',
      score: 250,
      medals: 5,
      weeklyGoal: 10,
      photoURL: ''
    };
    weeklyGoal.value = 10;
    
    // Static demo reports
    recentReports.value = [
      {
        id: '1',
        description: 'Ko\'chada plastik chiqindi topildi',
        category: 'chiqindilar',
        location: 'Toshkent',
        timestamp: new Date().toISOString(),
        imageURL: 'https://via.placeholder.com/300x200'
      },
      {
        id: '2', 
        description: 'Daryoda iflos suv',
        category: 'suv',
        location: 'Angren daryosi',
        timestamp: new Date().toISOString()
      }
    ];
    
    reportCount.value = 15;
    reportCountThisWeek.value = 3;
    loading.value = false;
    return;
  }

  // Firebase mode: original code
  // User doc
  const uref = doc(db, 'users', user.value.uid);
  onSnapshot(uref, (s) => {
    userDoc.value = { id: s.id, ...s.data() };
    weeklyGoal.value = userDoc.value?.weeklyGoal ?? 0;
    loading.value = false;
  });
  // Reports
  const rq = query(
    collection(db, 'reports'),
    where('userId', '==', user.value.uid),
    orderBy('timestamp', 'desc'),
    limit(12)
  );
  onSnapshot(rq, (snap) => {
    const rList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    recentReports.value = rList;
    reportCount.value = rList.length;
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    reportCountThisWeek.value = rList.filter((r: any) => {
      const t = r.timestamp?.toDate?.() || new Date();
      return t >= weekAgo;
    }).length;
  });
}

const saveGoal = async () => {
  goalError.value = '';
  goalSaved.value = false;
  savingGoal.value = true;
  
  try {
    if (!user.value) throw new Error('Foydalanuvchi aniqlanmadi');
    
    // Demo mode: simulate save
    if (user.value.uid === 'demo-user-123') {
      userDoc.value.weeklyGoal = weeklyGoal.value;
      goalSaved.value = true;
      return;
    }
    
    // Firebase mode: original code
    await updateDoc(doc(db, 'users', user.value.uid), { weeklyGoal: weeklyGoal.value });
    goalSaved.value = true;
  } catch (e: any) {
    goalError.value = e.message || 'Saqlashda xatolik';
  } finally {
    savingGoal.value = false;
    setTimeout(() => { goalSaved.value = false; }, 2000);
  }
};

function formatDate(ts: any) {
  if (!ts) return '';
  if (typeof ts === 'string') return new Date(ts).toLocaleString();
  if (ts instanceof Date) return ts.toLocaleString();
  return ts?.toLocaleString?.() || '';
}
</script>

<style scoped>
/* ...existing code... */
</style>