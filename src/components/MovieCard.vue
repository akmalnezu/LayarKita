<!-- [MovieCard.vue] Komponen kartu film untuk grid katalog/beranda: menampilkan poster, tombol cepat Watchlist, pratinjau modal, judul, genre, dan rating. -->
<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import GeometricPoster from './GeometricPoster.vue'
import { useFilmStore } from '@/composables/useFilmStore'

/**
 * Props:
 * - film: Objek film dari katalog.
 * - compact: Jika true, menggunakan rasio poster dan teks yang lebih ringkas.
 */
const props = defineProps({
  film: {
    type: Object,
    required: true
  },
  compact: {
    type: Boolean,
    default: false
  }
})

const router = useRouter()
const { isInWatchlist, toggleWatchlist, openPreviewModal } = useFilmStore()

/** Status apakah film ini sudah disimpan di Watchlist pengguna */
const saved = computed(() => isInWatchlist(props.film.id))

/** Navigasi ke halaman detail film */
const goToDetail = () => {
  router.push(`/film/${props.film.slug}`)
}
</script>

<template>
  <article
    class="group lk-card-glow relative flex flex-col rounded-2xl bg-[#13171d]/70 p-2.5 border border-[#292f38]/60 hover:border-[#c2f066]/45 cursor-pointer"
    @click="goToDetail"
  >
    <!-- Poster + Tombol Aksi Melayang (Watchlist & Quick Preview) -->
    <div class="relative">
      <GeometricPoster
        :film="film"
        :size="compact ? 'sm' : 'md'"
        :class="compact ? 'aspect-[4/4.6]' : 'aspect-[4/4.4]'"
      />

      <div class="absolute top-2.5 right-2.5 z-20 flex flex-col gap-1.5" @click.stop>
        <!-- Tombol Simpan/Hapus Watchlist -->
        <button
          type="button"
          :title="saved ? 'Hapus dari Watchlist' : 'Simpan ke Watchlist'"
          class="flex h-8 w-8 items-center justify-center rounded-lg border backdrop-blur-md transition-all duration-200 cursor-pointer"
          :class="
            saved
              ? 'bg-[#c2f066] text-[#11160d] border-[#c2f066] shadow-md shadow-[#c2f066]/20'
              : 'bg-[#090b0e]/75 text-[#f5f7fa] border-white/15 hover:bg-[#c2f066] hover:text-[#11160d] hover:border-[#c2f066]'
          "
          @click="toggleWatchlist(film.id)"
        >
          <i :class="saved ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark'" class="text-xs" />
        </button>

        <!-- Tombol Buka Modal Pratinjau Cepat -->
        <button
          type="button"
          title="Pratinjau Cepat"
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#090b0e]/75 text-[#f5f7fa] border border-white/15 backdrop-blur-md transition-all duration-200 hover:bg-[#181d25] hover:border-[#c2f066]/60 hover:text-[#c2f066] opacity-100 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
          @click="openPreviewModal(film)"
        >
          <i class="fa-solid fa-expand text-xs" />
        </button>
      </div>
    </div>

    <!-- Informasi Singkat Film di Bawah Poster -->
    <div class="mt-3 flex flex-col gap-1 px-0.5">
      <h3
        class="truncate text-sm sm:text-[15px] font-semibold text-[#f5f7fa] group-hover:text-[#c2f066] transition-colors"
      >
        {{ film.title }}
      </h3>
      <div class="flex items-center justify-between gap-2 text-xs">
        <span class="truncate text-[#99a3b2]">
          {{ film.year }} · {{ film.genre }}
        </span>
        <span class="flex shrink-0 items-center gap-1 font-bold text-[#f7ba45]">
          <i class="fa-solid fa-star text-[10px]" />
          {{ film.rating.toFixed(1) }}
        </span>
      </div>
    </div>
  </article>
</template>
