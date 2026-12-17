/**
 * ============================================================================
 * KONFIGURASI ROUTING APLIKASI (VUE ROUTER)
 * ============================================================================
 * Mengatur seluruh halaman (6 routes) pada LayarKita:
 * - `/`            -> Beranda (HomeView)
 * - `/jelajahi`    -> Katalog & Filter Film (CatalogView)
 * - `/film/:slug`  -> Detail Film & Ulasan (FilmDetailView)
 * - `/ruang-saya`  -> Dashboard Watchlist & Profil (DashboardView)
 * - `/masuk`       -> Halaman Login (LoginView, tanpa navbar/footer)
 * - `/daftar`      -> Halaman Registrasi (RegisterView, tanpa navbar/footer)
 * ============================================================================
 */

import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import CatalogView from '@/views/CatalogView.vue'
import FilmDetailView from '@/views/FilmDetailView.vue'
import DashboardView from '@/views/DashboardView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Beranda — LayarKita' }
  },
  {
    path: '/jelajahi',
    name: 'catalog',
    component: CatalogView,
    meta: { title: 'Jelajahi Katalog Film — LayarKita' }
  },
  {
    path: '/film/:slug',
    name: 'film-detail',
    component: FilmDetailView,
    meta: { title: 'Detail Film — LayarKita' }
  },
  {
    path: '/ruang-saya',
    name: 'dashboard',
    component: DashboardView,
    meta: { title: 'Ruang Film Saya — LayarKita' }
  },
  {
    path: '/masuk',
    name: 'login',
    component: LoginView,
    // hideShell: true menyembunyikan Header, Footer, & MobileBottomNav di App.vue
    meta: { title: 'Masuk — LayarKita', hideShell: true }
  },
  {
    path: '/daftar',
    name: 'register',
    component: RegisterView,
    meta: { title: 'Buat Akun Baru — LayarKita', hideShell: true }
  },
  {
    // Rute fallback jika URL tidak ditemukan
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  // Menggunakan Hash History agar halaman tidak 404 saat di-refresh di GitHub Pages
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

/** Memperbarui judul tab browser secara otomatis saat berpindah halaman */
router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
