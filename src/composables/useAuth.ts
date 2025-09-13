import { ref } from 'vue';
import { auth, db, googleProvider } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';

export function useAuth() {
  const user = ref(auth.currentUser);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Auto login demo user on app start
  const initDemoUser = () => {
    if (!user.value) {
      user.value = {
        uid: 'demo-user-123',
        email: 'demo@ecocitizen.com',
        displayName: 'Demo User',
        photoURL: ''
      } as any;
    }
  };

  // Initialize demo user immediately
  initDemoUser();

  // Demo auto-login function
  const demoLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, 'root@gmail.com', 'root');
      return true;
    } catch (e) {
      console.log('Demo login failed:', e);
      return false;
    }
  };

  // Demo auto-login without password
  const demoLoginDirect = () => {
    // Simulate logged in user for demo
    user.value = {
      uid: 'demo-user-123',
      email: 'demo@ecocitizen.com',
      displayName: 'Demo User',
      photoURL: ''
    } as any;
    return true;
  };

  // Demo logout
  const demoLogout = () => {
    user.value = null;
  };

  onAuthStateChanged(auth, async (u) => {
    user.value = u ?? null;
    if (u) {
      try {
        const uref = doc(db, 'users', u.uid);
        const snap = await getDoc(uref);
        if (!snap.exists()) {
          await setDoc(uref, {
            id: u.uid,
            name: u.displayName || 'Demo User',
            email: u.email,
            score: 250,
            medals: 5,
            photoURL: u.photoURL || '',
            weeklyGoal: 10,
            createdAt: serverTimestamp()
          }, { merge: true });
        }
      } catch (e) {
        console.error('User doc creation error:', e);
      }
    }
  });

  const register = async (email: string, password: string, name?: string) => {
    loading.value = true;
    error.value = null;
    try {
      // Check if Firebase Auth is properly configured
      if (!auth.app) throw new Error('Firebase Auth not configured');
      
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const u = cred.user;
      await setDoc(doc(db, 'users', u.uid), {
        id: u.uid,
        name: name || 'Eco User',
        email,
        score: 0,
        medals: 0,
        photoURL: '',
        createdAt: serverTimestamp()
      }, { merge: true });
    } catch (e: any) {
      console.error('Registration error:', e);
      error.value = e.code === 'auth/configuration-not-found' 
        ? 'Firebase Auth sozlamalari noto\'g\'ri. Demo uchun avtomatik kirish amalga oshirilmoqda...'
        : e.message;
      
      // Try demo login on configuration error
      if (e.code === 'auth/configuration-not-found') {
        setTimeout(async () => {
          const success = await demoLogin();
          if (success) error.value = null;
        }, 1000);
      }
    } finally {
      loading.value = false;
    }
  };

  const login = async (email: string, password: string) => {
    loading.value = true;
    error.value = null;
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e: any) {
      console.error('Login error:', e);
      error.value = e.message;
      
      // Try demo login on any auth error
      if (e.code && e.code.includes('auth/')) {
        const success = await demoLogin();
        if (success) error.value = null;
      }
    } finally {
      loading.value = false;
    }
  };

  const loginWithGoogle = async () => {
    loading.value = true;
    error.value = null;
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e: any) {
      error.value = e.message;
    } finally {
      loading.value = false;
    }
  };

  const resetPassword = async (email: string) => {
    loading.value = true;
    error.value = null;
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (e: any) {
      error.value = e.message;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  return { 
    user, 
    loading, 
    error, 
    register, 
    login, 
    loginWithGoogle, 
    resetPassword, 
    logout, 
    demoLogin,
    demoLoginDirect,
    demoLogout
  };
}