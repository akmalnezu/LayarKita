<!-- [DashboardView.vue] Halaman Ruang Film Saya (rute '/ruang-saya'): menampilkan statistik akun, koleksi Watchlist, riwayat ulasan, dan profil pengguna. -->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import MovieCard from '@/components/MovieCard.vue'
import { useFilmStore } from '@/composables/useFilmStore'
import { DASHBOARD_TABS } from '@/config/appConfig'
import emptyWatchlistImg from '@/assets/empty-watchlist.svg'

const router = useRouter()
const {
  currentUser,
  watchlistFilms,
  userReviews,
  averageRating,
  toggleWatchlist,
  logoutUser
} = useFilmStore()

/** Tab aktif di sidebar dashboard ('ringkasan' | 'watchlist' | 'reviews' | 'profil') */
const activeTab = ref('ringkasan')

/** Menghitung genre yang paling sering muncul di Watchlist pengguna */
const topGenre = computed(() => {
  const counts = {}
  for (const f of watchlistFilms.value) {
    counts[f.genre] = (counts[f.genre] || 0) + 1
  }
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
  return sorted.length ? sorted[0][0] : currentUser.value.favoriteGenre
})

/** Kartu statistik Bento di bagian atas Dashboard */
const statCards = computed(() => [
  {
    label: 'Film di watchlist',
    value: watchlistFilms.value.length,
    sub: 'Siap ditonton',
    subColor: 'text-[#c2f066]'
  },
  {
    label: 'Rata-rata rating',
    value: averageRating.value,
    sub: 'Dari koleksi kamu',
    subColor: 'text-[#f7ba45]'
  },
  {
    label: 'Ulasan komunitas',
    value: userReviews.value.length,
    sub: 'Aktif berdiskusi',
    subColor: 'text-[#c2f066]'
  },
  {
    label: 'Genre favorit',
    value: topGenre.value,
    sub: 'Paling sering',
    subColor: 'text-[#99a3b2]'
  }
])
</script>

<template>
  <div class="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Sidebar Navigasi Dashboard (Tab diambil dari src/config/appConfig.js) -->
      <aside class="lg:col-span-3 rounded-2xl bg-[#13171d] border border-[#292f38] p-4 flex flex-col justify-between gap-6">
        <div class="space-y-4">
          <p class="px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#99a3b2]">
            Ruang Film Saya
          </p>
          <nav class="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
            <button
              v-for="item in DASHBOARD_TABS"
              :key="item.id"
              type="button"
              class="flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer"
              :class="
                activeTab === item.id
                  ? 'bg-[#c2f066]/15 text-[#c2f066] border border-[#c2f066]/35 font-semibold'
                  : 'text-[#99a3b2] hover:bg-[#181d25] hover:text-[#f5f7fa] border border-transparent'
              "
              @click="activeTab = item.id"
            >
              <i :class="item.icon" class="w-4 text-center" />
              <span>{{ item.label }}</span>
            </button>
          </nav>
        </div>

        <!-- Ringkasan Profil Pengguna di Bawah Sidebar (Desktop) -->
        <div class="hidden lg:flex items-center justify-between gap-3 border-t border-[#292f38] pt-4 px-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#c2f066] text-xs font-bold text-[#11160d]">
              {{ currentUser.name.charAt(0).toUpperCase() }}
            </div>
            <div class="min-w-0">
              <p class="truncate text-xs font-semibold text-[#f5f7fa]">{{ currentUser.fullName }}</p>
              <p class="text-[10px] text-[#99a3b2]">Member sejak {{ currentUser.memberSince }}</p>
            </div>
          </div>
          <button
            type="button"
            title="Keluar"
            class="text-[#99a3b2] hover:text-rose-400 transition-colors cursor-pointer"
            @click="logoutUser(); router.push('/masuk')"
          >
            <i class="fa-solid fa-right-from-bracket text-xs" />
          </button>
        </div>
      </aside>

      <!-- Konten Utama Dashboard -->
      <div class="lg:col-span-9 space-y-8">
        <!-- Header Sapaan -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1
              class="text-2xl sm:text-3xl font-bold text-[#f5f7fa]"
              style="font-family: var(--font-display)"
            >
              Selamat datang, {{ currentUser.name }} 👋
            </h1>
            <p class="mt-1 text-xs sm:text-sm text-[#99a3b2]">
              Jejak tontonan, watchlist, dan ulasanmu tersimpan di sini.
            </p>
          </div>
          <router-link
            to="/jelajahi"
            class="inline-flex h-10 w-fit items-center justify-center gap-2 rounded-xl bg-[#c2f066] px-5 text-xs font-semibold text-[#151a11] hover:brightness-105"
          >
            <i class="fa-solid fa-compass" />
            <span>Temukan film</span>
          </router-link>
        </div>

        <!-- Baris Statistik Bento -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
          <div
            v-for="stat in statCards"
            :key="stat.label"
            class="rounded-2xl bg-[#13171d] p-4 sm:p-5 border border-[#292f38] space-y-1"
          >
            <p class="text-[11px] font-medium text-[#99a3b2]">{{ stat.label }}</p>
            <p class="text-xl sm:text-3xl font-bold text-[#f5f7fa] truncate">{{ stat.value }}</p>
            <p class="text-[11px]" :class="stat.subColor">{{ stat.sub }}</p>
          </div>
        </div>

        <!-- Seksi Koleksi Watchlist -->
        <section v-if="activeTab === 'ringkasan' || activeTab === 'watchlist'" class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-lg sm:text-xl font-bold text-[#f5f7fa]">Watchlist kamu</h2>
            <button
              v-if="activeTab === 'ringkasan' && watchlistFilms.length"
              type="button"
              class="text-xs font-semibold text-[#c2f066] hover:underline cursor-pointer"
              @click="activeTab = 'watchlist'"
            >
              Lihat semua →
            </button>
          </div>

          <div
            v-if="watchlistFilms.length"
            class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5"
          >
            <MovieCard
              v-for="film in activeTab === 'ringkasan' ? watchlistFilms.slice(0, 4) : watchlistFilms"
              :key="film.id"
              :film="film"
            />
          </div>

          <!-- Ilustrasi SVG Saat Watchlist Kosong -->
          <div
            v-else
            class="flex flex-col items-center justify-center rounded-2xl bg-[#13171d] border border-[#292f38] py-12 px-6 text-center space-y-3"
          >
            <img :src="emptyWatchlistImg" alt="Watchlist kosong" class="w-40" />
            <h3 class="text-base font-bold text-[#f5f7fa]">Watchlist masih kosong</h3>
            <p class="max-w-xs text-xs text-[#99a3b2]">
              Simpan film yang ingin kamu tonton nanti dengan klik ikon bookmark pada kartu film.
            </p>
            <router-link
              to="/jelajahi"
              class="mt-1 inline-flex h-10 items-center rounded-xl bg-[#c2f066] px-5 text-xs font-semibold text-[#151a11]"
            >
              Jelajahi Katalog
            </router-link>
          </div>
        </section>

        <!-- Seksi Riwayat Ulasan -->
        <section v-if="activeTab === 'ringkasan' || activeTab === 'reviews'" class="space-y-4">
          <h2 class="text-lg sm:text-xl font-bold text-[#f5f7fa]">Ulasan terakhir</h2>
          <div class="space-y-3">
            <div
              v-for="rev in userReviews.slice(0, activeTab === 'ringkasan' ? 3 : 10)"
              :key="rev.id"
              class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#13171d] p-4 border border-[#292f38] hover:border-[#c2f066]/40 transition-colors cursor-pointer"
              @click="router.push(`/film/${rev.filmSlug}`)"
            >
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-sm font-bold text-[#f5f7fa]">{{ rev.filmTitle }}</span>
                  <span class="flex items-center gap-0.5 text-xs text-[#f7ba45]">
                    <i v-for="n in rev.stars" :key="n" class="fa-solid fa-star" />
                  </span>
                  <span class="text-[11px] text-[#99a3b2]">oleh {{ rev.author }}</span>
                </div>
                <p class="text-xs text-[#99a3b2]">{{ rev.comment }}</p>
              </div>
              <span class="shrink-0 text-[11px] text-[#c2f066] font-medium">Lihat film →</span>
            </div>
          </div>
        </section>

        <!-- Tab Pengaturan Profil -->
        <section v-if="activeTab === 'profil'" class="rounded-2xl bg-[#13171d] p-6 border border-[#292f38] space-y-5">
          <h2 class="text-lg font-bold text-[#f5f7fa]">Profil Saya</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div class="rounded-xl bg-[#181d25] p-4 border border-[#292f38]">
              <p class="text-[#99a3b2]">Nama Pengguna</p>
              <p class="mt-1 text-sm font-semibold text-[#f5f7fa]">{{ currentUser.fullName }}</p>
            </div>
            <div class="rounded-xl bg-[#181d25] p-4 border border-[#292f38]">
              <p class="text-[#99a3b2]">Email</p>
              <p class="mt-1 text-sm font-semibold text-[#f5f7fa]">{{ currentUser.email }}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-3">
            <router-link
              to="/masuk"
              class="inline-flex h-10 items-center rounded-xl bg-[#181d25] px-4 text-xs font-semibold text-[#f5f7fa] border border-[#292f38] hover:border-[#c2f066]"
            >
              Ganti Akun
            </router-link>
            <button
              v-if="watchlistFilms.length"
              type="button"
              class="inline-flex h-10 items-center rounded-xl bg-rose-500/15 px-4 text-xs font-semibold text-rose-300 border border-rose-500/30 cursor-pointer"
              @click="toggleWatchlist(watchlistFilms[0].id)"
            >
              Hapus 1 item teratas Watchlist
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
