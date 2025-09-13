<template>
  <div class="p-4 max-w-5xl mx-auto bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold mb-6 text-center text-gray-800">Ekologik bozor</h1>

    <!-- Demo foydalanuvchi balansi -->
    <div v-if="demoUser" class="mb-8 bg-white p-4 rounded-lg shadow-md border border-gray-200">
      <p class="text-lg text-gray-700">
        Salom, <span class="font-bold text-gray-900">{{ demoUser.name }}</span>!
      </p>
      <p class="text-xl mt-1">
        Sizning balansingiz:
        <span class="font-semibold text-green-600 animate-pulse">{{ demoUser.ecoCoins }}</span> EcoCoin
      </p>
    </div>

    <!-- Xatolik yoki muvaffaqiyat xabarlari -->
    <div v-if="error" class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded-r-lg" role="alert">
      <p class="font-bold">Xatolik</p>
      <p>{{ error }}</p>
    </div>

    <div v-if="message" class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 rounded-r-lg" role="alert">
      <p class="font-bold">Muvaffaqiyat</p>
      <p>{{ message }}</p>
    </div>

    <!-- Demo mahsulotlar ro'yxati -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="p in demoProducts" 
        :key="p.id" 
        class="border rounded-xl p-4 shadow-lg flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300 bg-white overflow-hidden group"
      >
        <div>
          <div class="overflow-hidden rounded-md mb-4">
            <img 
              :src="p.imageUrl" 
              :alt="p.name" 
              class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
            >
          </div>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">{{ p.name }}</h2>
          <p class="text-gray-600 mb-4 text-sm h-16">{{ p.description }}</p>
        </div>
        <div class="mt-auto">
          <p class="text-2xl font-bold text-gray-800 mb-4">{{ p.price }} <span class="text-lg font-normal">EcoCoin</span></p>
          <button 
            @click="buy(p)" 
            class="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Sotib olish
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// Demo foydalanuvchi ma'lumotlari
const demoUser = ref({
  uid: 'demo-user-123',
  name: 'Ali Valiyev',
  ecoCoins: 500, // Boshlang'ich balans
});

// Demo mahsulotlar ro'yxati (to'g'ri suratlar linklari bilan)
const demoProducts = ref([
  { 
    id: 1, 
    name: 'Eko-sumka', 
    description: 'Qayta ishlangan paxtadan tikilgan, plastik paketlar o\'rnini bosuvchi ekologik yechim.', 
    price: 50, 
    imageUrl: 'https://images.unsplash.com/photo-1594498653385-d8172793f6e5?w=400&h=300&fit=crop&crop=center' 
  },
  { 
    id: 2, 
    name: 'Po\'lat suv idishi', 
    description: 'Zanglamaydigan po\'latdan yasalgan, ichimliklarni issiq yoki sovuq saqlaydigan ko\'p martalik idish.', 
    price: 75, 
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-247e961d21a7?w=400&h=300&fit=crop&crop=center' 
  },
  { 
    id: 3, 
    name: 'Bambuk tish cho\'tkasi', 
    description: '100% biologik parchalanadigan bambukdan yasalgan, plastik chiqindilarni kamaytirish uchun ajoyib tanlov.', 
    price: 25, 
    imageUrl: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=300&fit=crop&crop=center' 
  },
  { 
    id: 4, 
    name: 'Quyosh quvvatlagichi', 
    description: 'Sayr, safar va favqulodda vaziyatlar uchun telefoningizni quyosh energiyasi bilan quvvatlang.', 
    price: 250, 
    imageUrl: 'https://images.unsplash.com/photo-1509390162514-416395821c1a?w=400&h=300&fit=crop&crop=center' 
  },
  { 
    id: 5, 
    name: 'Urug\'li qalamlar', 
    description: 'Ishlatib bo\'lingan qalamni tuproqqa eksangiz, undan ko\'kat yoki gul unib chiqadi.', 
    price: 15, 
    imageUrl: 'https://placeholderjs.com/400x300/4ade80/ffffff?text=Urug\'li%20qalamlar&font-size=20' 
  },
  { 
    id: 6, 
    name: 'Kompost chelagi', 
    description: 'Oshxona chiqindilarini to\'plab, o\'simliklaringiz uchun tabiiy o\'g\'it tayyorlang.', 
    price: 120, 
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&crop=center' 
  },
]);

const error = ref<string | null>(null);
const message = ref<string | null>(null);

// Sotib olish funksiyasining demo versiyasi
const buy = (product: any) => {
  // Eski xabarlarni tozalash
  error.value = null;
  message.value = null;

  // Balansni tekshirish
  if (demoUser.value.ecoCoins < product.price) {
    error.value = 'Balansingizda mablag\' yetarli emas!';
    return;
  }

  // Balansdan pulni yechib olish (demo)
  demoUser.value.ecoCoins -= product.price;

  // Muvaffaqiyatli xabar ko'rsatish
  message.value = `Siz "${product.name}" mahsulotini muvaffaqiyatli sotib oldingiz!`;
};
</script>