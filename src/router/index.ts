import { createRouter, createWebHistory } from 'vue-router';
import { onAuthStateChanged, getAuth } from 'firebase/auth';

const routes = [
  { path: '/', name: 'landing', component: () => import('../views/Landing.vue') },
  { path: '/dashboard', name: 'dashboard', component: () => import('../views/Dashboard.vue'), meta: { requiresAuth: true } },
  { path: '/login', name: 'login', component: () => import('../views/Login.vue') },
  { path: '/reports', name: 'reports', component: () => import('../views/Reports.vue'), meta: { requiresAuth: true } },
  { path: '/leaderboard', name: 'leaderboard', component: () => import('../views/Leaderboard.vue'), meta: { requiresAuth: true } },
  { path: '/marketplace', name: 'marketplace', component: () => import('../views/Marketplace.vue'), meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' } // default to landing
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Demo mode: no auth required, allow all routes
router.beforeEach((to, from, next) => {
  // Allow access to all routes without authentication
  next();
});

export default router;
