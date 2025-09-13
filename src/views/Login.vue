<template>
  <div class="max-w-md mx-auto mt-12 bg-white p-6 rounded-xl shadow border border-ecoGray">
    <h1 class="text-xl font-semibold mb-4 text-ecoDark">Kirish / Ro‘yxatdan o‘tish</h1>
    <div class="flex gap-3 mb-4">
      <button @click="mode='login'" :class="tabClass('login')">Kirish</button>
      <button @click="mode='register'" :class="tabClass('register')">Ro‘yxatdan o‘tish</button>
      <button @click="mode='reset'" :class="tabClass('reset')">Parolni unutdingizmi?</button>
    </div>

    <form @submit.prevent="onSubmit" class="space-y-3">
      <div v-if="mode==='register'">
        <label class="text-sm">Ism</label>
        <input v-model="name" class="w-full border rounded-lg p-2" placeholder="Ismingiz" />
      </div>
      <div>
        <label class="text-sm">Email</label>
        <input v-model="email" type="email" class="w-full border rounded-lg p-2" placeholder="email@example.com" required />
      </div>
      <div v-if="mode!=='reset'">
        <label class="text-sm">Parol</label>
        <input v-model="password" type="password" class="w-full border rounded-lg p-2" placeholder="••••••••" required />
      </div>

      <button class="w-full bg-ecoGreen text-white py-2 rounded-xl" :disabled="loading">
        {{ mode==='login' ? 'Kirish' : mode==='register' ? 'Ro‘yxatdan o‘tish' : 'Parolni tiklash' }}
      </button>
      <div class="text-center text-sm text-gray-500">yoki</div>
      <button type="button" @click="loginWithGoogle" class="w-full border py-2 rounded-xl">Google bilan davom etish</button>

      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAuth } from '../composables/useAuth';

const { register, login, loginWithGoogle, resetPassword, loading, error } = useAuth();

const mode = ref<'login'|'register'|'reset'>('login');
const email = ref('');
const password = ref('');
const name = ref('');

const tabClass = (m: string) => computed(() =>
  `text-sm px-3 py-1 rounded-full border ${mode.value===m ? 'bg-ecoGreen text-white border-ecoGreen' : 'bg-white'}`
).value;

const onSubmit = async () => {
  if (mode.value === 'login') await login(email.value, password.value);
  else if (mode.value === 'register') await register(email.value, password.value, name.value);
  else await resetPassword(email.value);
};
</script>
