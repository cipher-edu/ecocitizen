import { ref, onMounted, watchEffect } from 'vue';
import { db } from '../firebase';
import {
  addDoc, collection, doc, getDocs, limit, onSnapshot, orderBy,
  query, serverTimestamp, updateDoc, where, getDoc
} from 'firebase/firestore';

export type Report = {
  reportId?: string;
  userId: string;
  imageURL?: string;
  description: string;
  location?: string;
  category?: string; // "chiqindilar", "suv", ...
  score?: number; // AI tomonidan berilgan ball
  severity?: 'past' | 'o\'rta' | 'yuqori';
  recommendations?: string[];
  timestamp?: any;
};

export type Product = {
  id?: string;
  name: string;
  description: string;
  price: number; // EcoCoin/score
  imageURL?: string;
};

export function useRealtimeCollection<T = any>(path: string, q?: any) {
  const items = ref<T[]>([]);
  const loading = ref(true);
  const unsub = onSnapshot(q ?? collection(db, path), (snap) => {
    items.value = snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));
    loading.value = false;
  });
  onMounted(() => unsub);
  return { items, loading };
}

export async function submitReport(r: Report) {
  await addDoc(collection(db, 'reports'), {
    ...r,
    timestamp: serverTimestamp()
  });
  // AI tahlil natijasiga qarab ball qo'shish
  const uref = doc(db, 'users', r.userId);
  const snap = await getDoc(uref);
  if (snap.exists()) {
    const current = snap.data().score || 0;
    const aiBonus = r.score ? Math.floor(r.score / 10) : 10; // AI tahlilga qarab bonus
    await updateDoc(uref, { score: current + aiBonus });
  }
}

export function queryReports(filters: { category?: string; from?: Date; to?: Date; userId?: string } = {}) {
  const clauses: any[] = [];
  if (filters.category) clauses.push(where('category', '==', filters.category));
  if (filters.userId) clauses.push(where('userId', '==', filters.userId));
  // date filter can be added if needed with where('timestamp', '>=', from) ...
  const qy = query(collection(db, 'reports'), ...clauses, orderBy('timestamp', 'desc'));
  return useRealtimeCollection('reports', qy);
}

export function useLeaderboard(top = 50) {
  const qy = query(collection(db, 'users'), orderBy('score', 'desc'), limit(top));
  return useRealtimeCollection('users', qy);
}

export async function purchaseProduct(userId: string, product: Product) {
  // reduce user's score
  const uref = doc(db, 'users', userId);
  const snap = await getDoc(uref);
  if (!snap.exists()) throw new Error('User not found');
  const current = snap.data().score || 0;
  if (current < product.price) throw new Error('Yetarli ball yo‘q');
  await updateDoc(uref, { score: current - product.price });
  await addDoc(collection(db, 'orders'), {
    userId,
    productId: product.id,
    price: product.price,
    timestamp: serverTimestamp()
  });
}

export function useProducts() {
  // Could be Firestore 'products' collection; if empty, fallback to static defaults
  const { items, loading } = useRealtimeCollection<Product>('products');
  watchEffect(() => {
    // no-op; keep realtime
  });
  return { items, loading };
}
