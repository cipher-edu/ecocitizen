<template>
  <div class="bg-[#0a192f] text-gray-200 font-sans antialiased">
    <!-- Fixed navigation header -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-[#0a192f]/90 backdrop-blur-sm border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-full bg-green-500 inline-block"></span>
          <span class="font-bold text-white text-xl">EcoCitizen</span>
        </div>
        <div class="hidden md:flex items-center gap-6">
          <a href="#problems" class="text-sm text-gray-300 hover:text-green-400 transition-colors">Muammolar</a>
          <a href="#features" class="text-sm text-gray-300 hover:text-green-400 transition-colors">Imkoniyatlar</a>
          <a href="#platforms" class="text-sm text-gray-300 hover:text-green-400 transition-colors">Platformalar</a>
          <router-link to="/dashboard" class="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition-colors">
            Boshlash
          </router-link>
        </div>
      </div>
    </nav>

    <!-- 1. ASOSIY EKRAN (HERO SECTION) -->
    <section class="relative min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <!-- Orqa fondagi animatsiya -->
      <div class="absolute inset-0 z-0 opacity-30">
        <div class="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2">
          <div class="planet-orbit" v-for="i in 3" :key="i" :style="`animation-duration: ${15 + i * 5}s`"></div>
        </div>
      </div>

      <div class="relative z-10 text-center">
        <!-- Markazdagi 3D effektli globus animatsiyasi -->
        <div class="globe-container w-48 h-48 mx-auto mb-8">
          <div class="globe-shadow"></div>
          <div class="globe">
            <div class="globe-surface"></div>
            <div class="globe-lines"></div>
          </div>
        </div>
        <h1 class="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
          <span class="block">Atrof-muhitni birgalikda</span>
          <span class="block text-green-400">himoya qilamiz: EcoCitizen</span>
        </h1>
        <p class="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-400">
          Sayyoramizni toza saqlash uchun har birimizning hissasi muhim. Loyihamiz ekologik muammolarni hal qilishda fuqarolarni birlashtiradi.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-4">
          <router-link to="/dashboard" class="inline-block bg-green-500 text-white font-bold text-lg py-3 px-8 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105">
            Platformani kashf etish
          </router-link>
          <a href="#problems" class="inline-block border-2 border-green-500 text-green-500 font-bold text-lg py-3 px-8 rounded-full hover:bg-green-500 hover:text-white transition-all duration-300">
            Ko'proq bilish
          </a>
        </div>
      </div>
    </section>

    <!-- 2. EKOLOGIK MUAMMOLAR VA YECHIM -->
    <section id="problems" class="py-20 px-4">
      <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div class="text-left">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">Ekologik muammolar va yechim</h2>
          <p class="text-xl font-semibold text-gray-300 mb-4">Bugungi muammolar:</p>
          <ul class="space-y-3 mb-8">
            <li v-for="problem in problems" :key="problem" class="flex items-center text-lg text-gray-400">
              <svg class="h-5 w-5 mr-3 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg>
              {{ problem }}
            </li>
          </ul>
          <p class="text-gray-300">
            EcoCitizen ilovasi bu muammolarni hal qilish uchun fuqarolarni birlashtiradi va har kimga atrof-muhitni himoya qilishda o'z hissasini qo'shish imkoniyatini beradi.
          </p>
        </div>
        <div>
          <img src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&h=400&fit=crop&crop=center" alt="Ekologik muammolar tasviri" class="rounded-2xl shadow-lg shadow-green-500/10 w-full h-auto object-cover">
        </div>
      </div>
    </section>
    
    <!-- 3. ASOSIY IMKONIYATLAR -->
    <section id="features" class="py-20 px-4 bg-[#112240]">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
          Asosiy imkoniyatlar
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Har bir imkoniyat kartochkasi -->
          <div v-for="feature in features" :key="feature.title" :class="[feature.bgColorClass, 'feature-card p-8 rounded-lg border border-slate-800 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 flex flex-col']">
            <div class="flex items-center justify-center h-16 w-16 rounded-full bg-white/10 mb-6 flex-shrink-0" v-html="feature.icon"></div>
            <h3 class="text-2xl font-bold text-white mb-4">{{ feature.title }}</h3>
            <p class="text-gray-400 flex-grow">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. GEMINI AI YORDAMI -->
    <section class="py-20 px-4">
      <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
           <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center" alt="Gemini AI yordami" class="rounded-2xl shadow-lg shadow-blue-500/10 w-full h-auto object-cover">
        </div>
        <div class="text-left">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Gemini AI yordami</h2>
          <p class="text-gray-400 mb-8">
            Gemini API integratsiyasi orqali foydalanuvchi yuklagan rasmlardan avtomatik ravishda tavsif yaratiladi. Bu texnologiya xabar berish jarayonini tezlashtiradi va aniqligini oshiradi.
          </p>
          <div class="space-y-6">
            <div v-for="step in geminiSteps" :key="step.id" class="flex items-start">
              <div class="flex flex-col items-center mr-4">
                <div class="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/10 border-2 border-blue-500 text-blue-300 font-bold text-xl">{{ step.id }}</div>
                <div v-if="step.id !== '03'" class="w-px h-12 bg-slate-700"></div>
              </div>
              <div>
                <h3 class="text-xl font-bold text-white mb-1">{{ step.title }}</h3>
                <p class="text-gray-400">{{ step.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. PLATFORMALAR VA IMKONIYATLAR -->
    <section id="platforms" class="py-20 px-4 bg-[#112240]">
        <div class="max-w-7xl mx-auto">
            <h2 class="text-3xl md:text-4xl font-bold text-center mb-12 text-white">Platformalar va Imkoniyatlar</h2>
            <div class="grid md:grid-cols-2 gap-10">
                <!-- Mobil ilova -->
                <div class="bg-[#0a192f] p-8 rounded-2xl border border-slate-800">
                    <h3 class="text-2xl font-bold text-center text-white mb-6">Mobil ilova</h3>
                    <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&crop=center" alt="Mobil ilova" class="rounded-lg mb-6 w-full h-auto object-contain">
                    <ul class="space-y-3">
                        <li v-for="item in mobileFeatures" :key="item" class="flex items-center text-lg text-gray-300">
                            <svg class="w-5 h-5 mr-3 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            {{ item }}
                        </li>
                    </ul>
                </div>
                <!-- Telegram bot -->
                <div class="bg-[#0a192f] p-8 rounded-2xl border border-slate-800">
                    <h3 class="text-2xl font-bold text-center text-white mb-6">Telegram bot</h3>
                    <img src="https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&h=400&fit=crop&crop=center" alt="Telegram bot" class="rounded-lg mb-6 w-full h-auto object-contain">
                    <ul class="space-y-3">
                        <li v-for="item in telegramFeatures" :key="item" class="flex items-center text-lg text-gray-300">
                            <svg class="w-5 h-5 mr-3 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            {{ item }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- 6. JAMIYAT KUCHI -->
    <section class="py-20 px-4">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Jamiyat Kuchi</h2>
                <p class="text-xl text-gray-400 max-w-2xl mx-auto">
                    Birgalikda kuchli! Har bir fuqaroning hissasi sayyoramizni himoya qilishda muhim ahamiyat kasb etadi.
                </p>
            </div>

            <!-- Yangi grid-based dizayn -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div v-for="(item, index) in communityAspects" :key="item.title" 
                     class="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 rounded-2xl border border-slate-700 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105">
                    <!-- Orqa fon effekti -->
                    <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <!-- Ikon konteyner -->
                    <div class="relative z-10 flex flex-col items-center text-center">
                        <div class="w-16 h-16 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <div v-html="item.icon" class="transform group-hover:rotate-12 transition-transform duration-300"></div>
                        </div>
                        
                        <!-- Matn -->
                        <h3 class="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                            {{ item.title }}
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                            {{ item.description }}
                        </p>
                        
                        <!-- Raqam badge -->
                        <div class="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {{ index + 1 }}
                        </div>
                    </div>
                    
                    <!-- Animatsiya uchun chiziqlar -->
                    <div class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                        <div class="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-green-500 rounded-tl-lg"></div>
                        <div class="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-blue-500 rounded-br-lg"></div>
                    </div>
                </div>
            </div>

            <!-- Qo'shimcha statistika -->
            <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div v-for="stat in communityStats" :key="stat.label" class="text-center">
                    <div class="text-3xl md:text-4xl font-bold text-green-400 mb-2">{{ stat.number }}</div>
                    <div class="text-gray-400 text-sm">{{ stat.label }}</div>
                </div>
            </div>
        </div>
    </section>

    <!-- 7. HARAKATGA CHAQIRUV (CALL TO ACTION) -->
    <section class="py-20 px-4 bg-[#112240]">
        <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-4xl md:text-5xl font-extrabold text-white">Keling, sayyoramiz uchun birgalikda harakat qilamiz!</h2>
            <p class="mt-4 text-lg text-gray-400">
                EcoCitizen - bu shunchaki ilova emas, balki butun dunyo bo'ylab ekologik muammolarni hal qilishda birlashadigan faol fuqarolar harakati.
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-4">
                 <router-link to="/dashboard" class="inline-block bg-blue-500 text-white font-bold text-lg py-3 px-8 rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-105">
                    Platformani boshlash
                </router-link>
                <router-link to="/reports" class="inline-block bg-gray-700 text-white font-bold text-lg py-3 px-8 rounded-full shadow-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105">
                    Xabar yuborish
                </router-link>
            </div>
        </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const problems = ref([
  "Chiqindilar to'planishi",
  "Havo ifloslanishi",
  "Suv resurslarining ifloslanishi",
  "Fuqarolarning passivligi"
]);

const features = ref([
  {
    title: 'Xabar berish',
    description: 'Atrof-muhit muammolarini mobil ilova orqali joylashuvni aniqlagan holda tezkor xabar berish imkoniyati.',
    icon: `<svg class="h-8 w-8 text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.584M15 18h-3.09c-2.73 0-5.233-1.099-7.071-2.929Z" /></svg>`,
    bgColorClass: 'bg-green-500/10'
  },
  {
    title: 'Rag\'batlantirish tizimi',
    description: 'Har bir faoliyat uchun ballar, medallar va chegirmalar olish orqali motivatsiyani oshirish.',
    icon: `<svg class="h-8 w-8 text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 11.3V5.637A1.636 1.636 0 0 1 10.636 4h2.728A1.636 1.636 0 0 1 15 5.637V11.3M15 11.3v2.863a1.636 1.636 0 0 1-1.636 1.637h-2.728A1.636 1.636 0 0 1 9 14.163V11.3Zm-6 0a1.636 1.636 0 0 1 1.636-1.637h1.636a1.636 1.636 0 0 1 1.636 1.637v2.863a1.636 1.636 0 0 1-1.636 1.637H4.636A1.636 1.636 0 0 1 3 14.163V11.3Z" /></svg>`,
    bgColorClass: 'bg-green-500/10'
  },
  {
    title: 'Jamiyat',
    description: 'Foydalanuvchilar oʻrtasida oʻzaro aloqa, jamoaviy tadbirlar va tajriba almashish platformasi.',
    icon: `<svg class="h-8 w-8 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.284-1.255-.778-1.682M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.284-1.255.778-1.682m0 0A5.01 5.01 0 0112 12a5.01 5.01 0 014.222 2.318M12 12a5 5 0 00-4.222-2.318M12 12V6a3 3 0 016 0v2a3 3 0 01-6 0V6zM6 6a3 3 0 016 0v2a3 3 0 01-6 0V6z" /></svg>`,
    bgColorClass: 'bg-blue-500/10'
  },
   {
    title: 'BigData',
    description: 'Olingan suratlar va AI tahlillari orqali doimiy statistik maʼlumotlarni olib borish va hududlarni tahlil qilish.',
    icon: `<svg class="h-8 w-8 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 1.1.9 2 2 2h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2zm8-4v2m-4 2h8m-8 4h8m-8 4h4" /></svg>`,
    bgColorClass: 'bg-blue-500/10'
  },
  {
    title: 'Eco Market',
    description: 'Kichik va oʻrta biznesni qoʻllab-quvvatlash hamda ekologik toza bozorni yoʻlga qoʻyish.',
    icon: `<svg class="h-8 w-8 text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>`,
    bgColorClass: 'bg-green-500/10'
  },
]);

const geminiSteps = ref([
    { id: '01', title: 'Rasm yuklash', description: 'Foydalanuvchi muammo rasmini yuklaydi' },
    { id: '02', title: 'AI tahlili', description: 'Gemini rasmni tahlil qiladi' },
    { id: '03', title: 'Avtomatik tavsif', description: 'Tizim muammo haqida batafsil ma\'lumot yaratadi' }
]);

const mobileFeatures = ref(['Toʻliq funksional xarita', 'Ragʻbatlantirish tizimi', 'Jamiyat funksiyalari', 'Batafsil statistika']);
const telegramFeatures = ref(['Tezkor xabar berish', 'Soddalashtirilgan interfeys', 'Darhol foydalanish', 'Keng qamrovli']);

const communityAspects = ref([
    { 
        title: 'Muloqot', 
        description: 'Foydalanuvchilar oʻrtasida fikr almashish va tajriba boʻlishish platformasi', 
        icon: `<svg class="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>`
    },
    { 
        title: 'Tadbirlar', 
        description: 'Jamoaviy tozalash va ekologik tadbirlarni tashkil etish', 
        icon: `<svg class="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`
    },
    { 
        title: 'Hamkorlik', 
        description: 'Davlat va xususiy tashkilotlar bilan hamkorlikda ishlash', 
        icon: `<svg class="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.284-1.255-.778-1.682M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.284-1.255.778-1.682m0 0A5.01 5.01 0 0112 12a5.01 5.01 0 014.222 2.318"></path></svg>`
    },
    { 
        title: 'Taʼlim', 
        description: 'Ekologik xabardorlik va taʼlim dasturlari orqali bilim ulashish', 
        icon: `<svg class="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>`
    }
]);

const communityStats = ref([
    { number: '1000+', label: 'Faol foydalanuvchi' },
    { number: '500+', label: 'Hal qilingan muammo' },
    { number: '50+', label: 'Tashkil etilgan tadbir' },
    { number: '25+', label: 'Hamkor tashkilot' }
]);

</script>

<style scoped>
/* Futuristik orqa fon va globus animatsiyalari (avvalgidek qoldirildi) */
@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.planet-orbit { position: absolute; top: 0; left: 0; right: 0; bottom: 0; border: 1px solid rgba(72, 187, 120, 0.2); border-radius: 50%; animation: rotate linear infinite; }
.planet-orbit:nth-child(2) { transform: rotate(45deg); }
.planet-orbit:nth-child(3) { transform: rotate(-45deg); }
.globe-container { position: relative; display: flex; align-items: center; justify-content: center; }
.globe { width: 100%; height: 100%; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #48bb78, #1a2a45 80%); position: relative; overflow: hidden; animation: rotate 30s linear infinite; box-shadow: 0 0 20px rgba(72, 187, 120, 0.5), inset 0 0 30px rgba(0,0,0,0.5); }
.globe-shadow { position: absolute; bottom: -20px; width: 100%; height: 20px; background: black; border-radius: 50%; filter: blur(15px); opacity: 0.3; }
.globe-surface { position: absolute; width: 200%; height: 100%; background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50"><path d="M 0 50 Q 25 25 50 50 T 100 50" stroke="rgba(255,255,255,0.1)" fill="none"/></svg>'); animation: slide 15s linear infinite; }
.globe-lines { position: absolute; inset: 0; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 50%; }
.globe-lines::before, .globe-lines::after { content: ''; position: absolute; inset: 0; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 50%; }
.globe-lines::before { transform: rotateX(70deg); }
.globe-lines::after { transform: rotateY(70deg); }
@keyframes slide { from { transform: translateX(0%); } to { transform: translateX(-50%); } }
.feature-card { box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7); }

/* Smooth scroll for anchor links */
html {
  scroll-behavior: smooth;
}
</style>