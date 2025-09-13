<template>
  <div class="space-y-4">
    <div class="bg-white p-4 rounded-xl shadow border flex flex-wrap gap-3 items-end">
      <div>
        <label class="text-sm">Toifa</label>
        <select v-model="category" class="border rounded-lg p-2">
          <option value="">Barchasi</option>
          <option value="chiqindilar">Chiqindilar</option>
          <option value="suv">Suv ifloslanishi</option>
          <option value="havo">Havo</option>
        </select>
      </div>
      <div>
        <label class="text-sm">Joylashuv</label>
        <input v-model="location" class="border rounded-lg p-2" placeholder="Mas., Toshkent" />
      </div>
      <button @click="reload" class="bg-ecoGreen text-white px-4 py-2 rounded-xl">Filter</button>
    </div>

    <div class="bg-white p-4 rounded-xl shadow border">
      <h2 class="font-semibold mb-3">Yangi xabar yuborish</h2>
      <form @submit.prevent="submit" class="space-y-3">
        <div class="grid gap-3 md:grid-cols-2">
          <textarea v-model="newReport.description" class="border rounded-lg p-2 md:col-span-2" placeholder="Muammo haqida batafsil yozing..." rows="3" required></textarea>
          <input v-model="newReport.location" class="border rounded-lg p-2" placeholder="Joylashuv (ixtiyoriy)" />
          <input type="file" @change="handleImageUpload" accept="image/*" class="border rounded-lg p-2" />
        </div>
        
        <div v-if="analyzing" class="bg-blue-50 p-3 rounded-lg">
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <span class="text-sm text-blue-600">AI tahlil qilyapti...</span>
          </div>
        </div>

        <div v-if="analysis" class="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 class="font-semibold text-green-800 mb-2">AI Tahlili</h3>
          <div class="grid gap-2 text-sm">
            <div><strong>Kategoriya:</strong> {{ categoryNames[analysis.category] }}</div>
            <div><strong>Jiddiylik:</strong> {{ severityNames[analysis.severity] }}</div>
            <div><strong>Ball:</strong> {{ analysis.score }}/100</div>
            <div><strong>Tavsiyalar:</strong></div>
            <ul class="list-disc list-inside ml-2 text-green-700">
              <li v-for="rec in analysis.recommendations" :key="rec">{{ rec }}</li>
            </ul>
          </div>
        </div>

        <div v-if="imageAnalysis" class="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <h3 class="font-semibold text-purple-800 mb-2">Rasmni tahlili</h3>
          <div class="grid gap-2 text-sm">
            <div><strong>Umumiy tavsif:</strong> {{ imageAnalysis.summary }}</div>
            <div><strong>Aniqlangan narsalar:</strong> {{ imageAnalysis.objects.join(', ') }}</div>
          </div>
        </div>

        <div class="flex gap-3">
          <button type="button" @click="analyzeWithAI" :disabled="!newReport.description && !newReport.imageBase64 || analyzing" 
            class="bg-blue-500 text-white px-4 py-2 rounded-xl disabled:bg-gray-300">
            AI Tahlil
          </button>
          <button type="submit" :disabled="submitting" 
            class="bg-ecoGreen text-white px-4 py-2 rounded-xl disabled:bg-gray-300 flex-1">
            {{ submitting ? 'Yuboriyapti...' : 'Yuborish' }}
          </button>
        </div>
      </form>
      <p v-if="err" class="text-red-600 text-sm mt-2">{{ err }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <ReportCard v-for="r in reports" :key="r.id"
        :userName="userMap[r.userId]?.name" :userPhoto="userMap[r.userId]?.photoURL"
        :dateText="new Date(r.timestamp).toLocaleString()"
        :category="r.category" :imageURL="r.imageURL" :description="r.description" 
        :location="r.location" :score="r.score" :severity="r.severity" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { queryReports, submitReport } from '../composables/useFirestore';
import { useAuth } from '../composables/useAuth';
import { useGemini, type EcoAnalysis, type ImageAnalysis } from '../composables/useGemini';
import ReportCard from '../components/ReportCard.vue';
import { db } from '../firebase';
import { onSnapshot, doc } from 'firebase/firestore';

const { user } = useAuth();
const { analyzeEcoReport, analyzeImage, loading: analyzing, error: geminiError } = useGemini();

const category = ref<string>('');
const location = ref<string>('');

// Demo mode: use static reports for demo user
const reports = ref<any[]>([
  {
    id: '1',
    userId: 'demo-user-123',
    description: 'Ko\'chada plastik chiqindi topildi',
    category: 'chiqindilar',
    location: 'Toshkent',
    timestamp: new Date().toISOString(),
    imageURL: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
    score: 45,
    severity: 'o\'rta'
  },
  {
    id: '2', 
    userId: 'demo-user-123',
    description: 'Daryoda iflos suv',
    category: 'suv',
    location: 'Angren daryosi',
    timestamp: new Date().toISOString(),
    imageURL: 'https://images.unsplash.com/photo-1567949017911-151c38b002e5?w=300&h=200&fit=crop',
    score: 55,
    severity: 'yuqori'
  },
  {
    id: '3',
    userId: 'demo-user-123',
    description: 'Havoda tutun va gazlar',
    category: 'havo',
    location: 'Namangan',
    timestamp: new Date().toISOString(),
    imageURL: 'https://images.unsplash.com/photo-1508264165352-258db2e98f9c?w=300&h=200&fit=crop',
    score: 65,
    severity: 'yuqori'
  }
]);

const analysis = ref<EcoAnalysis | null>(null);
const imageAnalysis = ref<ImageAnalysis | null>(null);
const submitting = ref(false);

const categoryNames = {
  'chiqindilar': 'Chiqindilar',
  'suv': 'Suv ifloslanishi', 
  'havo': 'Havo ifloslanishi',
  'umumiy': 'Umumiy'
};

const severityNames = {
  'past': 'Past',
  'o\'rta': 'O\'rtacha',
  'yuqori': 'Yuqori'
};

const userMap = ref<Record<string, any>>({
  'demo-user-123': {
    name: 'Demo User',
    email: 'demo@ecocitizen.com',
    photoURL: ''
  }
});

const newReport = ref<any>({
  description: '',
  imageURL: '',
  imageBase64: '',
  location: '',
  category: ''
});
const err = ref<string| null>(null);

const analyzeWithAI = async () => {
  if (!newReport.value.description && !newReport.value.imageBase64) {
    err.value = 'Tahlil qilish uchun matn yoki rasm kiriting.';
    return;
  }
  
  try {
    analysis.value = null;
    imageAnalysis.value = null;
    err.value = null;

    if (newReport.value.description) {
      analysis.value = await analyzeEcoReport(
        newReport.value.description,
        newReport.value.location,
        newReport.value.imageBase64
      );
      newReport.value.category = analysis.value.category;
    }

    if (newReport.value.imageBase64) {
      imageAnalysis.value = await analyzeImage(newReport.value.imageBase64);
    }
    
  } catch (e: any) {
    err.value = 'AI tahlilida xatolik: ' + e.message;
  }
};

const getDemoAnalysis = (description: string): EcoAnalysis => {
  const text = description.toLowerCase();
  
  let category: EcoAnalysis['category'] = 'umumiy';
  let score = 30;
  
  if (text.includes('plastik') || text.includes('qog') || text.includes('axlat') || text.includes('chiqindi')) {
    category = 'chiqindilar';
    score = 45;
  } else if (text.includes('suv') || text.includes('daryo') || text.includes('iflos')) {
    category = 'suv';
    score = 55;
  } else if (text.includes('havo') || text.includes('tutun') || text.includes('gaz')) {
    category = 'havo';
    score = 50;
  }

  const severity: EcoAnalysis['severity'] = score > 60 ? 'yuqori' : score > 30 ? 'o\'rta' : 'past';

  return {
    category,
    severity,
    score,
    recommendations: [
      'Mahalliy hokimiyatga xabar bering',
      'Atrofdagilarni ogohlantiring',
      'Tozalash ishlariga qatnashing'
    ],
    description: 'Demo AI tahlili: ' + description
  };
};

const handleImageUpload = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (file) {
    // Rasm URL yaratish
    newReport.value.imageURL = URL.createObjectURL(file);
    
    // Rasm base64 formatda o'tkazish AI uchun
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // "data:image/jpeg;base64," qismini olib tashlash
      newReport.value.imageBase64 = base64String.split(',')[1];
    };
    reader.readAsDataURL(file);
  }
};

const reload = () => {
  // For simplicity, local filter by category/location
  // In production, replace with Firestore where clauses
};

const submit = async () => {
  err.value = null;
  submitting.value = true;
  
  try {
    if (!user.value) throw new Error('Avtorizatsiya talab qilinadi');
    
    // Agar AI tahlil qilinmagan bo'lsa, avval tahlil qilish
    if (!analysis.value && !imageAnalysis.value && (newReport.value.description || newReport.value.imageBase64)) {
      await analyzeWithAI();
    }
    
    const reportData = {
      userId: user.value.uid,
      description: newReport.value.description,
      imageURL: newReport.value.imageURL || '',
      location: newReport.value.location || '',
      category: newReport.value.category || analysis.value?.category || 'umumiy',
      score: analysis.value?.score || 30,
      severity: analysis.value?.severity || 'o\'rta',
      recommendations: analysis.value?.recommendations || []
    };
    
    // Demo mode: add to local reports
    const newId = Date.now().toString();
    const demoReport = {
      id: newId,
      ...reportData,
      timestamp: new Date().toISOString()
    };
    
    reports.value.unshift(demoReport);
    
    // Foydalanuvchiga ball qo'shish (AI tahlil natijasiga qarab)
    if (analysis.value) {
      const bonusScore = Math.floor(analysis.value.score / 10);
      console.log(`Foydalanuvchi ${bonusScore} ball oldi!`);
    }
    
    // Formani tozalash
    newReport.value = { description: '', imageURL: '', imageBase64: '', location: '', category: '' };
    analysis.value = null;
    imageAnalysis.value = null;
    
  } catch (e: any) {
    err.value = e.message;
  } finally {
    submitting.value = false;
  }
};
</script>