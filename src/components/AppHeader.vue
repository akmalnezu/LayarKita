<!-- [AppHeader.vue] Komponen navigasi atas (Navbar) untuk Desktop & Tablet, dilengkapi pencarian cepat, tombol Film Roulette, dan drawer menu Mobile. -->
<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useFilmStore } from '@/composables/useFilmStore'
import { APP_CONFIG, DESKTOP_NAV_LINKS } from '@/config/appConfig'
import brandEmblem from '@/assets/brand-emblem.svg'

const route = useRoute()
const router = useRouter()
const { films, watchlistIds, openPreviewModal, pickRandomFilm } = useFilmStore()

// --- STATE LOKAL NAVBAR ---
const searchQuery = ref('')
const searchFocused = ref(false)
const mobileMenuOpen = ref(false)

/** Hasil pencarian cepat (maksimal 5 film) untuk dropdown di Navbar Desktop */
const quickResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return []
  return films.value
    .filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.genre.toLowerCase().includes(q) ||
        String(f.year).includes(q) ||
        f.director.toLowerCase().includes(q)
    )
    .slice(0, 5)
})

/** Mengirim kata kunci pencarian ke halaman Katalog (/jelajahi?q=...) */
const submitSearch = () => {
  const q = searchQuery.value.trim()
  searchFocused.value = false
  mobileMenuOpen.value = false
  router.push({ path: '/jelajahi', query: q ? { q } : {} })
}

/** Membuka halaman detail saat salah satu hasil dropdown diklik */
const selectQuickResult = (film) => {
  searchQuery.value = ''
  searchFocused.value = false
  router.push(`/film/${film.slug}`)
}

/** Fitur kreatif: memilih 1 film acak dan menampilkannya di QuickPreviewModal */
const spinRoulette = () => {
  const chosen = pickRandomFilm()
  if (chosen) openPreviewModal(chosen)
}

/** Menentukan apakah link navigasi sedang aktif sesuai URL saat ini */
const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="sticky top-0 z-40 w-full lk-glass border-b border-[#292f38]">
    <div class="mx-auto flex h-[70px] sm:h-[76px] max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
      <!-- Logo Brand + Menu Navigasi Utama -->
      <div class="flex items-center gap-6 lg:gap-10">
        <router-link to="/" class="flex items-center gap-2.5 group shrink-0">
          <img
            :src="brandEmblem"
            alt="LayarKita"
            class="h-8 w-8 sm:h-9 sm:w-9 rounded-[10px] transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"
          />
          <span
            class="text-lg sm:text-xl font-bold tracking-tight text-[#f5f7fa]"
            style="font-family: var(--font-display)"
          >
            {{ APP_CONFIG.brandFirst }}<span class="text-[#c2f066]">{{ APP_CONFIG.brandAccent }}</span>
          </span>
        </router-link>

        <!-- Link Navigasi Desktop & Tablet (diubah lewat src/config/appConfig.js) -->
        <nav class="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Navigasi Utama">
          <router-link
            v-for="item in DESKTOP_NAV_LINKS"
            :key="item.to"
            :to="item.to"
            class="relative flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors"
            :class="
              isActive(item.to)
                ? 'text-[#c2f066] bg-[#c2f066]/10'
                : 'text-[#99a3b2] hover:text-[#f5f7fa] hover:bg-white/5'
            "
          >
            <span>{{ item.label }}</span>
            <span
              v-if="item.showBadge && watchlistIds.length"
              class="ml-0.5 rounded-full bg-[#c2f066]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#c2f066]"
            >
              {{ watchlistIds.length }}
            </span>
          </router-link>
        </nav>
      </div>

      <!-- Kotak Pencarian Cepat (khusus layar XL ke atas agar tidak bertabrakan) -->
      <div class="relative hidden xl:block w-full max-w-[320px]">
        <form @submit.prevent="submitSearch" class="relative flex items-center">
          <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-3.5 text-sm text-[#818a99]" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari judul film, genre, atau tahun..."
            class="h-[42px] w-full rounded-[13px] bg-[#181d25] pl-10 pr-4 text-xs text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none transition-colors"
            @focus="searchFocused = true"
            @blur="setTimeout(() => (searchFocused = false), 180)"
          />
        </form>

        <!-- Dropdown Hasil Pencarian Instan -->
        <div
          v-if="searchFocused && quickResults.length"
          class="absolute left-0 right-0 top-[48px] z-50 overflow-hidden rounded-2xl bg-[#13171d] border border-[#292f38] shadow-2xl shadow-black/60"
        >
          <div class="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#99a3b2] border-b border-[#292f38]/60">
            Hasil Cepat
          </div>
          <button
            v-for="film in quickResults"
            :key="film.id"
            type="button"
            class="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-[#181d25] transition-colors cursor-pointer"
            @mousedown.prevent="selectQuickResult(film)"
          >
            <div class="flex items-center gap-3 min-w-0">
              <span
                class="h-8 w-6 shrink-0 rounded-md border border-white/10"
                :style="{ backgroundColor: film.palette.bg }"
              />
              <div class="min-w-0">
                <p class="truncate text-xs font-semibold text-[#f5f7fa]">{{ film.title }}</p>
                <p class="text-[11px] text-[#99a3b2]">{{ film.year }} · {{ film.genre }}</p>
              </div>
            </div>
            <span class="shrink-0 text-xs font-bold text-[#f7ba45]">
              ★ {{ film.rating.toFixed(1) }}
            </span>
          </button>
        </div>
      </div>

      <!-- Tombol Aksi Kanan (Acak Film, Cari, Masuk, CTA, & Hamburger Mobile) -->
      <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          type="button"
          title="Acak Film Malam Ini"
          class="hidden lg:flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#181d25] px-3 text-xs font-medium text-[#f5f7fa] border border-[#292f38] hover:border-[#c2f066]/60 hover:text-[#c2f066] transition-all cursor-pointer"
          @click="spinRoulette"
        >
          <i class="fa-solid fa-dice text-[#c2f066]" />
          <span class="hidden 2xl:inline">Acak Film</span>
        </button>

        <router-link
          to="/jelajahi"
          class="hidden md:flex xl:hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#181d25] px-3 text-xs text-[#99a3b2] border border-[#292f38] hover:text-[#f5f7fa]"
        >
          <i class="fa-solid fa-magnifying-glass" />
          <span>Cari</span>
        </router-link>

        <router-link
          to="/masuk"
          class="hidden sm:inline-flex shrink-0 items-center whitespace-nowrap px-2.5 py-2 text-[13px] font-medium text-[#f5f7fa] hover:text-[#c2f066] transition-colors"
        >
          Masuk
        </router-link>

        <router-link
          to="/jelajahi"
          class="hidden sm:inline-flex h-[40px] lg:h-[42px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#c2f066] px-4 lg:px-5 text-[13px] font-semibold text-[#151a11] hover:brightness-105 active:scale-[0.98] transition-all shadow-md shadow-[#c2f066]/15"
        >
          Mulai Jelajah
        </router-link>

        <!-- Tombol Buka/Tutup Menu Mobile -->
        <button
          type="button"
          class="flex md:hidden h-10 w-10 items-center justify-center rounded-xl bg-[#181d25] text-[#f5f7fa] border border-[#292f38]"
          aria-label="Buka Menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <i :class="mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" class="text-base" />
        </button>
      </div>
    </div>

    <!-- Drawer Menu Khusus Mobile -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden border-t border-[#292f38] bg-[#10141b] px-4 py-4 space-y-3"
    >
      <form @submit.prevent="submitSearch" class="relative flex items-center">
        <i class="fa-solid fa-magnifying-glass absolute left-3.5 text-xs text-[#818a99]" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari judul film, genre, atau tahun..."
          class="h-11 w-full rounded-xl bg-[#181d25] pl-10 pr-4 text-xs text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
        />
      </form>

      <div class="grid grid-cols-2 gap-2">
        <router-link
          to="/masuk"
          class="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#181d25] text-xs font-semibold text-[#f5f7fa] border border-[#292f38]"
          @click="mobileMenuOpen = false"
        >
          <i class="fa-solid fa-right-to-bracket text-[#c2f066]" />
          Masuk
        </router-link>
        <router-link
          to="/daftar"
          class="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#c2f066] text-xs font-semibold text-[#151a11]"
          @click="mobileMenuOpen = false"
        >
          <i class="fa-solid fa-user-plus" />
          Daftar
        </router-link>
      </div>

      <button
        type="button"
        class="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#13171d] text-xs font-semibold text-[#c2f066] border border-[#c2f066]/30"
        @click="mobileMenuOpen = false; spinRoulette()"
      >
        <i class="fa-solid fa-dice" />
        Bingung nonton apa? Acak Film!
      </button>
    </div>
  </header>
</template>
