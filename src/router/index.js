import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';

const routes = [
  // --- Rute Publik ---
  {
    path: '/',
    name: 'Home',
    component: HomeView,
  },
  {
    path: '/profil-sekolah',
    name: 'ProfilSekolah',
    component: () => import('../views/ProfilSekolahView.vue')
  },
  {
    path: '/alur',
    name: 'Alur',
    component: () => import('../views/AlurView.vue')
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('../views/FAQView.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/RegisterView.vue')
  },

  // --- Rute Siswa (Terlindungi) ---
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/formulir',
    name: 'Formulir',
    component: () => import('../views/FormulirView.vue'),
    meta: { requiresAuth: true }
  },

  // --- Rute Admin (Terlindungi) ---
  {
    path: '/admin/dashboard',
    name: 'AdminDashboard',
    component: () => import('../views/AdminDashboardView.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/pendaftar/:id',
    name: 'AdminDetail',
    component: () => import('../views/AdminDetailView.vue'),
    meta: { requiresAdmin: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation Guard untuk melindungi rute
router.beforeEach((to, from, next) => {
  const isUserLoggedIn = !!localStorage.getItem('userToken');
  const isAdminLoggedIn = !!localStorage.getItem('adminToken');

  if (to.meta.requiresAuth && !isUserLoggedIn) {
    // Jika rute butuh login siswa, tapi siswa belum login
    next({ name: 'Login' });
  } else if (to.meta.requiresAdmin && !isAdminLoggedIn) {
    // Jika rute butuh login admin, tapi admin belum login
    next({ name: 'Login' });
  } else {
    // Jika semua kondisi terpenuhi, lanjutkan navigasi
    next();
  }
});

export default router;