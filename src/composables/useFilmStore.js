/**
 * ============================================================================
 * GLOBAL STATE STORE (COMPOSABLE) — useFilmStore
 * ============================================================================
 * Mengelola seluruh state aplikasi LayarKita secara reaktif:
 * - Data katalog film & ulasan komunitas
 * - Daftar Watchlist pengguna (tersimpan otomatis di localStorage)
 * - Data sesi akun pengguna (Login / Daftar / Keluar)
 * - Kontrol modal global (RatingModal, QuickPreviewModal) & Toast notifikasi
 * ============================================================================
 */

import { ref, computed, watch } from 'vue'
import { INITIAL_FILMS } from '@/data/films'

/** Kunci penyimpanan di localStorage (ubah versi jika struktur data berubah) */
const STORAGE_KEY = 'layarkita_state_v1'

/** Profil bawaan agar Dashboard langsung bisa dicoba tanpa wajib daftar dulu */
const DEFAULT_USER = {
  name: 'Akmal',
  fullName: 'Akmal N.',
  email: 'akmal@layarkita.id',
  memberSince: '2025',
  favoriteGenre: 'Sci-Fi',
  isLoggedIn: true
}

/** Membaca data tersimpan dari localStorage secara aman */
function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const saved = loadSavedState()

// --- STATE GLOBAL (dibagikan ke seluruh komponen & halaman) ---
const films = ref(saved?.films || structuredClone(INITIAL_FILMS))
const watchlistIds = ref(saved?.watchlistIds || [1, 2, 7, 6, 9])
const currentUser = ref(saved?.currentUser || { ...DEFAULT_USER })

// --- STATE UI GLOBAL (Modal & Notifikasi Toast) ---
const ratingModalFilm = ref(null)
const previewModalFilm = ref(null)
const toast = ref({ show: false, message: '', type: 'success' })
let toastTimer = null

/** Menyimpan perubahan film, watchlist, dan user ke localStorage */
function persistState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        films: films.value,
        watchlistIds: watchlistIds.value,
        currentUser: currentUser.value
      })
    )
  } catch {
    // Abaikan jika browser membatasi localStorage
  }
}

watch([films, watchlistIds, currentUser], persistState, { deep: true })

/**
 * Composable utama untuk mengakses state & aksi aplikasi.
 * Dipanggil di dalam `<script setup>` komponen/halaman mana pun.
 */
export function useFilmStore() {
  /** Menampilkan notifikasi melayang (toast) selama 3 detik */
  const showToast = (message, type = 'success') => {
    toast.value = { show: true, message, type }
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toast.value.show = false
    }, 3000)
  }

  // --- HELPER PENCARIAN FILM ---
  const getFilmBySlug = (slug) => films.value.find((f) => f.slug === slug)
  const getFilmById = (id) => films.value.find((f) => f.id === id)

  // --- AKSI WATCHLIST ---
  const isInWatchlist = (filmId) => watchlistIds.value.includes(filmId)

  const toggleWatchlist = (filmId) => {
    const film = getFilmById(filmId)
    if (!film) return

    if (isInWatchlist(filmId)) {
      watchlistIds.value = watchlistIds.value.filter((id) => id !== filmId)
      showToast(`"${film.title}" dihapus dari Watchlist`, 'info')
    } else {
      watchlistIds.value = [filmId, ...watchlistIds.value]
      showToast(`"${film.title}" ditambahkan ke Watchlist!`, 'success')
    }
  }

  /** Daftar objek film lengkap yang tersimpan di Watchlist */
  const watchlistFilms = computed(() =>
    watchlistIds.value.map((id) => getFilmById(id)).filter(Boolean)
  )

  /** Gabungan seluruh ulasan dari semua film untuk ditampilkan di Dashboard */
  const userReviews = computed(() => {
    const list = []
    for (const film of films.value) {
      for (const rev of film.reviews) {
        list.push({
          ...rev,
          filmId: film.id,
          filmSlug: film.slug,
          filmTitle: film.title,
          filmYear: film.year
        })
      }
    }
    return list
  })

  /** Rata-rata rating dari koleksi Watchlist pengguna */
  const averageRating = computed(() => {
    if (!watchlistFilms.value.length) return '8.6'
    const sum = watchlistFilms.value.reduce((acc, f) => acc + f.rating, 0)
    return (sum / watchlistFilms.value.length).toFixed(1)
  })

  // --- AKSI ULASAN & RATING ---
  const addReview = (filmId, { stars, comment, mood }) => {
    const film = getFilmById(filmId)
    if (!film) return false

    const newRev = {
      id: `rev-${Date.now()}`,
      author: currentUser.value?.fullName || 'Pengguna Tamu',
      avatarBg: '#273822',
      stars,
      mood: mood || 'Wajib Nonton',
      comment: comment.trim(),
      date: 'Baru saja',
      helpful: 0,
      isUserReview: true
    }

    film.reviews.unshift(newRev)
    film.ratingCount += 1

    // Perbarui skor film (skala 10) berdasarkan bintang baru (stars * 2)
    const score10 = stars * 2
    film.rating = Number(((film.rating * 19 + score10) / 20).toFixed(1))

    showToast(`Ulasan untuk "${film.title}" berhasil dikirim!`, 'success')
    return true
  }

  /** Toggle tombol "Membantu" pada sebuah kartu ulasan */
  const toggleHelpful = (filmId, reviewId) => {
    const film = getFilmById(filmId)
    if (!film) return
    const rev = film.reviews.find((r) => r.id === reviewId)
    if (!rev) return

    if (rev.likedByMe) {
      rev.helpful = Math.max(0, rev.helpful - 1)
      rev.likedByMe = false
    } else {
      rev.helpful += 1
      rev.likedByMe = true
    }
  }

  // --- KONTROL MODAL GLOBAL ---
  const openRatingModal = (film) => {
    ratingModalFilm.value = film
  }
  const closeRatingModal = () => {
    ratingModalFilm.value = null
  }
  const openPreviewModal = (film) => {
    previewModalFilm.value = film
  }
  const closePreviewModal = () => {
    previewModalFilm.value = null
  }

  // --- AKSI AUTENTIKASI (DEMO LOKAL) ---
  const capitalize = (text) =>
    text ? text.charAt(0).toUpperCase() + text.slice(1) : 'Pengguna'

  const loginUser = ({ email, name }) => {
    const cleanName = capitalize(name?.trim() || email.split('@')[0] || 'Akmal')
    currentUser.value = {
      name: cleanName,
      fullName: `${cleanName} N.`,
      email,
      memberSince: '2025',
      favoriteGenre: 'Sci-Fi',
      isLoggedIn: true
    }
    showToast(`Selamat datang kembali, ${cleanName}!`, 'success')
  }

  const registerUser = ({ username, email }) => {
    const cleanName = capitalize(username.trim())
    currentUser.value = {
      name: cleanName,
      fullName: cleanName,
      email,
      memberSince: '2026',
      favoriteGenre: 'Animation',
      isLoggedIn: true
    }
    showToast(`Akun ${cleanName} berhasil dibuat! Selamat bergabung di LayarKita.`, 'success')
  }

  const logoutUser = () => {
    currentUser.value = { ...currentUser.value, isLoggedIn: false }
    showToast('Kamu telah keluar dari akun.', 'info')
  }

  /** Memilih 1 film secara acak untuk fitur Film Roulette */
  const pickRandomFilm = () => {
    const idx = Math.floor(Math.random() * films.value.length)
    return films.value[idx]
  }

  return {
    films,
    watchlistIds,
    watchlistFilms,
    currentUser,
    userReviews,
    averageRating,
    ratingModalFilm,
    previewModalFilm,
    toast,
    showToast,
    getFilmBySlug,
    getFilmById,
    isInWatchlist,
    toggleWatchlist,
    addReview,
    toggleHelpful,
    openRatingModal,
    closeRatingModal,
    openPreviewModal,
    closePreviewModal,
    loginUser,
    registerUser,
    logoutUser,
    pickRandomFilm
  }
}
