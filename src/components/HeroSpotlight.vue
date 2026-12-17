<!-- [HeroSpotlight.vue] Komponen bagian Hero di halaman Beranda: menampilkan headline utama, chip filter cepat, dan panel switcher film unggulan. -->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import GeometricPoster from './GeometricPoster.vue'
import { useFilmStore } from '@/composables/useFilmStore'
import { HERO_FILTER_CHIPS } from '@/config/appConfig'
import projectorGlow from '@/assets/projector-glow.svg'

/**
 * Props:
 * - featuredFilms: Array film unggulan (featured: true) yang bisa diganti-ganti di panel kanan.
 * - activeChip: ID chip filter cepat yang sedang aktif ('latest' | 'editor' | 'top').
 */
const props = defineProps({
  featuredFilms: {
    type: Array,
    required: true
  },
  activeChip: {
    type: String,
    default: 'top'
  }
})

/** Event saat pengguna memilih chip filter cepat */
const emit = defineEmits(['select-chip'])

const router = useRouter()
const { openRatingModal } = useFilmStore()

/** Indeks film unggulan yang sedang ditampilkan di panel kanan */
const activeIndex = ref(0)
const currentFilm = computed(() => props.featuredFilms[activeIndex.value] || props.featuredFilms[0])
</script>

<template>
  <section class="relative overflow-hidden rounded-3xl border border-[#292f38]/80 bg-[#0d1016] p-5 sm:p-8 lg:p-10">
    <!-- Dekorasi Cahaya Proyektor SVG -->
    <img
      :src="projectorGlow"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute -top-10 -right-10 w-[340px] opacity-60 select-none"
    />

    <div class="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      <!-- Kolom Kiri: Headline, Deskripsi, CTA, & Filter Cepat -->
      <div class="lg:col-span-6 flex flex-col gap-5">
        <div class="inline-flex w-fit items-center gap-2 rounded-full bg-[#c2f066]/10 px-3 py-1 border border-[#c2f066]/25">
          <span class="h-1.5 w-1.5 rounded-full bg-[#c2f066] animate-pulse" />
          <span class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c2f066]">
            Rekomendasi Minggu Ini
          </span>
        </div>

        <h1
          class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-tight text-[#f5f7fa]"
          style="font-family: var(--font-display)"
        >
          Film bagus,<br class="hidden sm:inline" />
          obrolan makin seru.
        </h1>

        <p class="max-w-lg text-sm sm:text-[15px] leading-relaxed text-[#99a3b2]">
          Temukan tontonan baru, kurasi watchlist pribadimu, dan bagikan rating jujur bersama komunitas pecinta sinema.
        </p>

        <!-- Tombol Aksi Utama -->
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <router-link
            to="/jelajahi"
            class="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-xl bg-[#c2f066] px-6 text-[13px] font-semibold text-[#151a11] hover:brightness-105 active:scale-[0.98] transition-all shadow-lg shadow-[#c2f066]/15"
          >
            <span>Jelajahi katalog</span>
            <i class="fa-solid fa-arrow-right text-xs" />
          </router-link>

          <button
            type="button"
            class="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-xl bg-[#181d25] px-5 text-[13px] font-semibold text-[#f5f7fa] border border-[#292f38] hover:border-[#c2f066]/50 hover:text-[#c2f066] transition-all cursor-pointer"
            @click="openRatingModal(currentFilm)"
          >
            <i class="fa-solid fa-star text-[#f7ba45] text-xs" />
            <span>Beri rating cepat</span>
          </button>
        </div>

        <!-- Chip Filter Cepat (konfigurasi di src/config/appConfig.js) -->
        <div class="flex flex-wrap items-center gap-2 pt-1">
          <button
            v-for="chip in HERO_FILTER_CHIPS"
            :key="chip.id"
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium border transition-all cursor-pointer"
            :class="
              activeChip === chip.id
                ? 'bg-[#c2f066] text-[#11160d] border-[#c2f066] font-semibold'
                : 'bg-[#181d25] text-[#99a3b2] border-[#292f38] hover:text-[#f5f7fa] hover:border-[#3c4554]'
            "
            @click="emit('select-chip', chip.id)"
          >
            <i :class="chip.icon" class="text-[10px]" />
            <span>{{ chip.label }}</span>
          </button>
        </div>
      </div>

      <!-- Kolom Kanan: Panel Film Unggulan (Featured Film Showcase) -->
      <div class="lg:col-span-6">
        <div
          v-if="currentFilm"
          class="group relative flex flex-col sm:flex-row items-stretch gap-5 rounded-2xl bg-[#13171d] p-4 sm:p-5 border border-[#292f38] hover:border-[#c2f066]/40 transition-colors"
        >
          <!-- Poster Film Unggulan -->
          <div
            class="w-full sm:w-[190px] lg:w-[210px] shrink-0 cursor-pointer"
            @click="router.push(`/film/${currentFilm.slug}`)"
          >
            <GeometricPoster :film="currentFilm" size="hero" class="aspect-[4/4.8] sm:h-full" />
          </div>

          <!-- Detail Singkat + Switcher Film Unggulan -->
          <div class="flex flex-1 flex-col justify-between gap-4 py-1">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold uppercase tracking-[0.14em] text-[#f7ba45]">
                  Featured Film
                </span>
                <div v-if="featuredFilms.length > 1" class="flex items-center gap-1.5">
                  <button
                    v-for="(item, idx) in featuredFilms"
                    :key="item.id"
                    type="button"
                    :aria-label="`Pilih ${item.title}`"
                    class="h-2 rounded-full transition-all cursor-pointer"
                    :class="
                      activeIndex === idx
                        ? 'w-6 bg-[#c2f066]'
                        : 'w-2 bg-[#292f38] hover:bg-[#495365]'
                    "
                    @click="activeIndex = idx"
                  />
                </div>
              </div>

              <h2
                class="text-xl sm:text-2xl font-bold text-[#f5f7fa] leading-snug cursor-pointer hover:text-[#c2f066] transition-colors"
                style="font-family: var(--font-display)"
                @click="router.push(`/film/${currentFilm.slug}`)"
              >
                {{ currentFilm.title }}
              </h2>

              <p class="text-xs text-[#99a3b2]">
                {{ currentFilm.year }} · {{ currentFilm.genres.slice(0, 2).join(' / ') }} · {{ currentFilm.duration }} menit
              </p>

              <p class="text-xs sm:text-[13px] leading-relaxed text-[#99a3b2] line-clamp-3">
                {{ currentFilm.shortSynopsis }}
              </p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[#292f38]/80 pt-3.5">
              <div class="flex items-baseline gap-2.5">
                <span class="flex items-center gap-1.5 text-base sm:text-lg font-bold text-[#f7ba45]">
                  <i class="fa-solid fa-star text-sm" />
                  {{ currentFilm.rating.toFixed(1) }} / 10
                </span>
                <span class="text-[11px] text-[#99a3b2]">{{ currentFilm.ratingLabel }}</span>
              </div>

              <router-link
                :to="`/film/${currentFilm.slug}`"
                class="inline-flex items-center gap-1.5 rounded-lg bg-[#c2f066]/15 px-3 py-1.5 text-xs font-semibold text-[#c2f066] hover:bg-[#c2f066] hover:text-[#11160d] transition-colors"
              >
                <span>Lihat detail</span>
                <i class="fa-solid fa-chevron-right text-[10px]" />
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
