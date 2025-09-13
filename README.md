<<<<<<< HEAD
# EcoCitizen - Ekologik Muammolarni Kuzatish Platformasi

EcoCitizen - bu ekologik muammolarni kuzatish, tahlil qilish va ularga qarshi choralar ko'rish uchun yaratilgan platforma. Foydalanuvchilar muammolar haqida xabar berishlari, AI yordamida tahlil qilishlari va tavsiyalar olishlari mumkin.

## Xususiyatlar

- **AI Tahlil:** Matn va rasmni tahlil qilish uchun Google Gemini AI integratsiyasi.
- **Demo Ma'lumotlar:** Demo foydalanuvchi uchun oldindan yuklangan ma'lumotlar va suratlar.
- **Kategoriya Ajratish:** Muammolarni chiqindilar, suv, havo va umumiy toifalarga ajratish.
- **Ball Tizimi:** Har bir xabar uchun AI tomonidan ball berish.
- **Tavsiyalar:** AI tomonidan muammolarni hal qilish uchun tavsiyalar.

## O'rnatish

1. **Loyihani klonlash:**
   ```bash
   git clone https://github.com/username/ecocitizen.git
   cd ecocitizen
   ```

2. **Bog'liqliklarni o'rnatish:**
   ```bash
   npm install
   ```

3. **.env faylini sozlash:**
   `.env` faylida quyidagi ma'lumotlarni to'ldiring:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_firebase_measurement_id

   VITE_GEMINI_API_KEY=your_google_ai_studio_api_key
   ```

4. **Loyihani ishga tushirish:**
   ```bash
   npm run dev
   ```

5. **Brauzerda ochish:**
   [http://localhost:5173](http://localhost:5173)

## Foydalanish

1. **Yangi xabar yuborish:**
   - Muammo haqida qisqacha tavsif yozing.
   - Rasm yuklang (ixtiyoriy).
   - "AI Tahlil" tugmasini bosing.
   - AI tomonidan kategoriya, ball va tavsiyalar aniqlanadi.
   - "Yuborish" tugmasi bilan xabarni saqlang.

2. **Demo Ma'lumotlar:**
   - Dashboard sahifasida demo foydalanuvchi uchun oldindan yuklangan ma'lumotlarni ko'ring.

## Texnologiyalar

- **Frontend:** Vue 3, TypeScript
- **Backend:** Firebase (Auth, Firestore)
- **AI:** Google Gemini AI

## Hissa qo'shish

Pull requestlar qabul qilinadi. Loyihani yaxshilash bo'yicha takliflaringizni yuboring.

## Litsenziya

MIT
=======
# ecocitizen
ecocitizen / ekofuqoro
>>>>>>> 706555d82f98f437f4ceb5ed307fda5178335d4a
