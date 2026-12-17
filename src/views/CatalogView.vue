<!-- [CatalogView.vue] Halaman Jelajahi Katalog Film (rute '/jelajahi'): menyediakan pencarian real-time, filter multi-kriteria, pengurutan, dan grid responsif. -->
<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FilterSidebar from '@/components/FilterSidebar.vue'
import MovieCard from '@/components/MovieCard.vue'
import { useFilmStore } from '@/composables/useFilmStore'
import { CATALOG_FILTER_GENRES, CATALOG_SORT_OPTIONS } from '@/config/appConfig'

const route = useRoute()
const router = useRouter()
const { films } = useFilmStore()

// --- STATE FILTER & PENCARIAN ---
const searchQuery = ref(route.query.q ? String(route.query.q) : '')
const selectedGenre = ref(route.query.genre ? String(route.query.genre) : 'Semua')
const selectedEra = ref('all')
const minRating = ref(0)
const sortBy = ref('rating')
const mobileFilterOpen = ref(false)

/** Sinkronkan state filter jika URL query berubah (misal dari Navbar atau klik Genre) */
watch(
  () => route.query,
  (q) => {
    if (q.q !== undefined) searchQuery.value = String(q.q)
    if (q.genre !== undefined) selectedGenre.value = String(q.genre)
  }
)

/** Mengecek apakah ada filter aktif yang diterapkan */
const hasActiveFilters = computed(
  () =>
    Boolean(searchQuery.value) ||
    selectedGenre.value !== 'Semua' ||
    selectedEra.value !== 'all' ||
    minRating.value > 0
)

/** Daftar film hasil penyaringan & pengurutan */
const filteredFilms = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()

  const matched = films.value.filter((f) => {
    const matchQuery =
      !q ||
      f.title.toLowerCase().includes(q) ||
      f.director.toLowerCase().includes(q) ||
      f.genres.some((g) => g.toLowerCase().includes(q)) ||
      String(f.year).includes(q)

    const matchGenre =
      selectedGenre.value === 'Semua' ||
      f.genre === selectedGenre.value ||
      f.genres.includes(selectedGenre.value)

    const matchEra =
      selectedEra.value === 'all' ||
      (selectedEra.value === '2020+' && f.year >= 2020) ||
      (selectedEra.value === 'before2020' && f.year < 2020)

    return matchQuery && matchGenre && matchEra && f.rating >= minRating.value
  })

  if (sortBy.value === 'rating') return [...matched].sort((a, b) => b.rating - a.rating)
  if (sortBy.value === 'newest') return [...matched].sort((a, b) => b.year - a.year)
  return [...matched].sort((a, b) => a.title.localeCompare(b.title))
})

/** Mengembalikan seluruh filter ke kondisi awal */
const resetFilters = () => {
  searchQuery.value = ''
  selectedGenre.value = 'Semua'
  selectedEra.value = 'all'
  minRating.value = 0
  sortBy.value = 'rating'
  router.replace({ path: '/jelajahi', query: {} })
}
</script>

<template>
  <div class="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-6">
    <!-- Header Katalog & Bar Pencarian -->
    <section class="space-y-4">
      <div>
        <h1
          class="text-2xl sm:text-3xl font-bold text-[#f5f7fa]"
          style="font-family: var(--font-display)"
        >
          Jelajahi katalog film
        </h1>
        <p class="mt-1 text-xs sm:text-sm text-[#99a3b2]">
          Cari judul, temukan genre baru, dan bandingkan rating komunitas.
        </p>
      </div>

      <!-- Input Pencarian + Tombol Filter Mobile + Dropdown Urutan -->
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="relative flex-1">
          <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#818a99]" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari film, sutradara, genre, atau tahun rilis..."
            class="h-12 w-full rounded-xl bg-[#13171d] pl-11 pr-10 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none transition-colors"
          />
          <button
            v-if="searchQuery"
            type="button"
            aria-label="Hapus pencarian"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-[#99a3b2] hover:text-[#f5f7fa] cursor-pointer"
            @click="searchQuery = ''"
          >
            <i class="fa-solid fa-xmark" />
          </button>
        </div>

        <div class="flex gap-2">
          <button
            type="button"
            class="lg:hidden inline-flex h-12 items-center gap-2 rounded-xl bg-[#181d25] px-4 text-xs font-semibold text-[#f5f7fa] border border-[#292f38]"
            @click="mobileFilterOpen = !mobileFilterOpen"
          >
            <i class="fa-solid fa-sliders text-[#c2f066]" />
            <span>Filter</span>
          </button>

          <select
            v-model="sortBy"
            aria-label="Urutkan film"
            class="h-12 shrink-0 rounded-xl bg-[#181d25] px-4 py-0 text-xs font-medium leading-normal text-[#f5f7fa] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
          >
            <option v-for="opt in CATALOG_SORT_OPTIONS" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>
      </div>

      <!-- Pil Genre Horizontal (khusus tampilan Tablet & Mobile) -->
      <div class="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          v-for="g in ['Semua', ...CATALOG_FILTER_GENRES]"
          :key="g"
          type="button"
          class="shrink-0 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer"
          :class="
            selectedGenre === g
              ? 'bg-[#c2f066] text-[#11160d] border-[#c2f066] font-semibold'
              : 'bg-[#181d25] text-[#99a3b2] border-[#292f38]'
          "
          @click="selectedGenre = g"
        >
          {{ g }}
        </button>
      </div>
    </section>

    <!-- Panel Filter Tambahan untuk Mobile/Tablet (bisa buka-tutup) -->
    <div v-if="mobileFilterOpen" class="lg:hidden">
      <FilterSidebar
        :genres="CATALOG_FILTER_GENRES"
        v-model:selected-genre="selectedGenre"
        v-model:selected-era="selectedEra"
        v-model:min-rating="minRating"
        @reset="resetFilters"
      />
    </div>

    <!-- Layout Utama Desktop: Sidebar Filter (Kiri) + Grid Hasil (Kanan) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div class="hidden lg:block lg:col-span-3 sticky top-[96px]">
        <FilterSidebar
          :genres="CATALOG_FILTER_GENRES"
          v-model:selected-genre="selectedGenre"
          v-model:selected-era="selectedEra"
          v-model:min-rating="minRating"
          @reset="resetFilters"
        />
      </div>

      <div class="lg:col-span-9 space-y-4">
        <div class="flex items-center justify-between">
          <p class="text-xs sm:text-sm font-semibold text-[#f5f7fa]">
            {{ filteredFilms.length }} film ditemukan
          </p>
          <button
            v-if="hasActiveFilters"
            type="button"
            class="text-xs font-medium text-[#c2f066] hover:underline cursor-pointer"
            @click="resetFilters"
          >
            Hapus semua filter
          </button>
        </div>

        <!-- Grid Kartu Film -->
        <div
          v-if="filteredFilms.length"
          class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5"
        >
          <MovieCard v-for="film in filteredFilms" :key="film.id" :film="film" />
        </div>

        <!-- Tampilan Kosong Jika Tidak Ada Hasil -->
        <div
          v-else
          class="flex flex-col items-center justify-center rounded-2xl bg-[#13171d] border border-[#292f38] py-16 px-6 text-center space-y-3"
        >
          <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#181d25] text-[#c2f066] border border-[#292f38]">
            <i class="fa-solid fa-film text-xl" />
          </div>
          <h3 class="text-base font-bold text-[#f5f7fa]">Film tidak ditemukan</h3>
          <p class="max-w-xs text-xs text-[#99a3b2]">
            Coba ubah kata kunci pencarian atau reset filter genre & tahun rilis.
          </p>
          <button
            type="button"
            class="mt-2 h-10 rounded-xl bg-[#c2f066] px-5 text-xs font-semibold text-[#151a11] cursor-pointer"
            @click="resetFilters"
          >
            Tampilkan semua film
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
