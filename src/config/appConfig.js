/**
 * ============================================================================
 * KONFIGURASI UTAMA APLIKASI LAYARKITA
 * ============================================================================
 * Ubah file ini jika kamu ingin mengganti:
 * - Nama brand, tagline, atau teks copyright
 * - Menu navigasi Desktop, Mobile, atau Dashboard
 * - Opsi filter rating, pengurutan katalog, atau label bintang
 * ============================================================================
 */

export const APP_CONFIG = {
  brandFirst: 'Layar',
  brandAccent: 'Kita',
  tagline: 'Katalog Film & Rating Komunitas',
  description:
    'Ruang kurasi film modern untuk menemukan tontonan terbaik, menyusun watchlist pribadi, dan berdiskusi jujur bersama penikmat sinema.',
  copyright: '© 2026 LayarKita. Dibuat dengan Vue 3, Tailwind CSS & Vue Router.'
}

/** Menu utama pada Navbar Desktop & Tablet */
export const DESKTOP_NAV_LINKS = [
  { label: 'Beranda', to: '/', icon: 'fa-solid fa-house' },
  { label: 'Jelajahi', to: '/jelajahi', icon: 'fa-solid fa-compass' },
  { label: 'Watchlist', to: '/ruang-saya', icon: 'fa-solid fa-bookmark', showBadge: true }
]

/** Tab navigasi bawah khusus tampilan Mobile */
export const MOBILE_NAV_TABS = [
  { label: 'Home', to: '/', icon: 'fa-solid fa-house' },
  { label: 'Cari', to: '/jelajahi', icon: 'fa-solid fa-magnifying-glass' },
  { label: 'Watchlist', to: '/ruang-saya', icon: 'fa-regular fa-heart', showBadge: true },
  { label: 'Profil', to: '/masuk', icon: 'fa-regular fa-user' }
]

/** Tab menu samping pada halaman Ruang Film Saya (Dashboard) */
export const DASHBOARD_TABS = [
  { id: 'ringkasan', label: 'Ringkasan', icon: 'fa-solid fa-table-cells-large' },
  { id: 'watchlist', label: 'Watchlist', icon: 'fa-solid fa-bookmark' },
  { id: 'reviews', label: 'Rating & Review', icon: 'fa-solid fa-star' },
  { id: 'profil', label: 'Profil Saya', icon: 'fa-solid fa-user' }
]

/** Chip filter cepat pada bagian Hero Beranda */
export const HERO_FILTER_CHIPS = [
  { id: 'latest', label: 'Rilis terbaru', icon: 'fa-solid fa-bolt' },
  { id: 'editor', label: 'Pilihan editor', icon: 'fa-solid fa-award' },
  { id: 'top', label: 'Rating tertinggi', icon: 'fa-solid fa-fire' }
]

/** Daftar genre yang ditampilkan di sidebar/pill filter Katalog */
export const CATALOG_FILTER_GENRES = [
  'Action',
  'Drama',
  'Sci-Fi',
  'Thriller',
  'Animation',
  'Fantasy',
  'Adventure'
]

/** Opsi filter rating minimum di Katalog */
export const RATING_FILTER_OPTIONS = [
  { label: 'Semua', value: 0 },
  { label: '★ 7.5+', value: 7.5 },
  { label: '★ 8.0+', value: 8.0 },
  { label: '★ 8.5+', value: 8.5 }
]

/** Opsi pengurutan film di halaman Katalog */
export const CATALOG_SORT_OPTIONS = [
  { label: 'Urutkan: Rating tertinggi', value: 'rating' },
  { label: 'Urutkan: Rilis terbaru', value: 'newest' },
  { label: 'Urutkan: Judul A–Z', value: 'title' }
]

/** Label deskriptif untuk setiap jumlah bintang (1–5) di modal rating */
export const STAR_LABELS = {
  1: 'Kurang Cocok',
  2: 'Biasa Saja',
  3: 'Cukup Seru',
  4: 'Sangat Bagus',
  5: 'Masterpiece!'
}
