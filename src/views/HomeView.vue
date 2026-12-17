<!-- [HomeView.vue] Halaman Beranda (rute '/'): menampilkan Hero Spotlight, daftar film populer, eksplorasi genre, rekomendasi malam ini, dan Film Roulette. -->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import HeroSpotlight from '@/components/HeroSpotlight.vue'
import MovieCard from '@/components/MovieCard.vue'
import { useFilmStore } from '@/composables/useFilmStore'
import { GENRES } from '@/data/films'

const router = useRouter()
const { films, openPreviewModal, pickRandomFilm } = useFilmStore()

/** Chip filter aktif yang mengontrol urutan film di bagian "Sedang ramai dibicarakan" */
const activeChip = ref('top')

/** Film unggulan untuk panel Hero Spotlight */
const featuredFilms = computed(() => films.value.filter((f) => f.featured))

/** Subjudul dinamis sesuai chip filter yang dipilih */
const trendingSubtitle = computed(() => {
  if (activeChip.value === 'latest') return 'Diurutkan dari rilis terbaru'
  if (activeChip.value === 'editor') return 'Kurasi spesial pilihan editor LayarKita'
  return 'Diurutkan berdasarkan rating tertinggi komunitas'
})

/** 5 film yang ditampilkan pada grid "Sedang ramai dibicarakan" */
const displayedTrending = computed(() => {
  const list = [...films.value]
  if (activeChip.value === 'latest') {
    return list.sort((a, b) => b.year - a.year).slice(0, 5)
  }
  if (activeChip.value === 'editor') {
    return list.filter((f) => f.editorPick).slice(0, 5)
  }
  return list.sort((a, b) => b.rating - a.rating).slice(0, 5)
})

/** Film rekomendasi khusus malam ini (ubah slug jika ingin mengganti filmnya) */
const tonightPick = computed(
  () => films.value.find((f) => f.slug === 'laskar-pelangi') || films.value[0]
)

/** Arahkan ke halaman Katalog dengan filter genre terpilih */
const goGenre = (genre) => {
  router.push({ path: '/jelajahi', query: { genre } })
}

/** Pilih 1 film acak dan tampilkan di QuickPreviewModal */
const spinTonight = () => {
  const chosen = pickRandomFilm()
  if (chosen) openPreviewModal(chosen)
}
</script>

<template>
  <div class="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-10 sm:space-y-12">
    <!-- Bagian 1: Hero Spotlight & Featured Film Switcher -->
    <HeroSpotlight
      :featured-films="featuredFilms"
      :active-chip="activeChip"
      @select-chip="(id) => (activeChip = id)"
    />

    <!-- Bagian 2: Grid Film "Sedang ramai dibicarakan" -->
    <section class="space-y-5">
      <div class="flex items-end justify-between gap-4">
        <div>
          <h2
            class="text-xl sm:text-2xl font-bold text-[#f5f7fa]"
            style="font-family: var(--font-display)"
          >
            Sedang ramai dibicarakan
          </h2>
          <p class="mt-0.5 text-xs text-[#99a3b2]">{{ trendingSubtitle }}</p>
        </div>

        <router-link
          to="/jelajahi"
          class="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#c2f066] hover:underline"
        >
          <span>Lihat semua film</span>
          <i class="fa-solid fa-arrow-right text-[10px]" />
        </router-link>
      </div>

      <!-- Grid Responsif: 2 kolom Mobile, 3 kolom Tablet, 5 kolom Desktop -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
        <MovieCard v-for="film in displayedTrending" :key="film.id" :film="film" />
      </div>
    </section>

    <!-- Bagian 3: Jelajahi Berdasarkan Genre -->
    <section class="space-y-4">
      <h2
        class="text-lg sm:text-xl font-bold text-[#f5f7fa]"
        style="font-family: var(--font-display)"
      >
        Jelajahi berdasarkan genre
      </h2>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="genre in GENRES"
          :key="genre"
          type="button"
          class="rounded-full bg-[#181d25] px-4 py-2 text-xs font-medium text-[#99a3b2] border border-[#292f38] hover:border-[#c2f066] hover:text-[#c2f066] hover:bg-[#c2f066]/10 transition-all cursor-pointer"
          @click="goGenre(genre)"
        >
          {{ genre }}
        </button>
      </div>
    </section>

    <!-- Bagian 4: Bento Bawah (Rekomendasi Malam Ini + Film Roulette) -->
    <section class="grid grid-cols-1 md:grid-cols-12 gap-5">
      <div
        v-if="tonightPick"
        class="md:col-span-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-[#13171d] p-5 border border-[#292f38] hover:border-[#c2f066]/40 transition-colors cursor-pointer"
        @click="router.push(`/film/${tonightPick.slug}`)"
      >
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#c2f066]">
            <i class="fa-solid fa-moon" />
            Rekomendasi untuk malam ini
          </span>
          <h3 class="text-lg font-bold text-[#f5f7fa]">
            {{ tonightPick.title }} · {{ tonightPick.year }}
          </h3>
          <p class="text-xs text-[#99a3b2] line-clamp-2 max-w-md">
            {{ tonightPick.shortSynopsis }}
          </p>
        </div>

        <div class="flex sm:flex-col items-center sm:items-end gap-3 shrink-0">
          <span class="inline-flex items-center gap-1 rounded-lg bg-[#f7ba45]/15 px-2.5 py-1 text-xs font-bold text-[#f7ba45]">
            <i class="fa-solid fa-star text-[10px]" />
            {{ tonightPick.rating.toFixed(1) }}
          </span>
          <span class="text-xs font-semibold text-[#c2f066]">Tonton info →</span>
        </div>
      </div>

      <div class="md:col-span-5 flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br from-[#182115] via-[#13171d] to-[#13171d] p-5 border border-[#c2f066]/30">
        <div class="space-y-1">
          <p class="text-xs font-bold text-[#c2f066] flex items-center gap-2">
            <i class="fa-solid fa-dice" />
            Film Roulette
          </p>
          <p class="text-sm font-semibold text-[#f5f7fa]">Bingung mau nonton apa malam ini?</p>
          <p class="text-xs text-[#99a3b2]">
            Biarkan LayarKita memilihkan satu film acak dari katalog unggulan untukmu.
          </p>
        </div>
        <button
          type="button"
          class="w-fit inline-flex items-center gap-2 rounded-xl bg-[#c2f066] px-4 py-2.5 text-xs font-semibold text-[#151a11] hover:brightness-105 cursor-pointer"
          @click="spinTonight"
        >
          <i class="fa-solid fa-shuffle" />
          <span>Putar Rekomendasi</span>
        </button>
      </div>
    </section>
  </div>
</template>
