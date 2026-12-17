<!-- [QuickPreviewModal.vue] Komponen modal pratinjau cepat (Quick View) untuk melihat sinopsis, rating, dan menyimpan Watchlist tanpa berpindah halaman. -->
<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import GeometricPoster from './GeometricPoster.vue'
import { useFilmStore } from '@/composables/useFilmStore'

const router = useRouter()
const {
  previewModalFilm,
  closePreviewModal,
  isInWatchlist,
  toggleWatchlist,
  openRatingModal
} = useFilmStore()

/** Status Watchlist untuk film yang sedang dipratinjau */
const saved = computed(() =>
  previewModalFilm.value ? isInWatchlist(previewModalFilm.value.id) : false
)

/** Menutup modal lalu membuka halaman Detail Film penuh */
const goDetail = () => {
  const slug = previewModalFilm.value.slug
  closePreviewModal()
  router.push(`/film/${slug}`)
}

/** Beralih dari QuickPreviewModal ke RatingModal */
const openRate = () => {
  const film = previewModalFilm.value
  closePreviewModal()
  openRatingModal(film)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="page-fade">
      <div
        v-if="previewModalFilm"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        @click.self="closePreviewModal"
      >
        <div
          class="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#13171d] border border-[#292f38] shadow-2xl"
          role="dialog"
          aria-modal="true"
        >
          <!-- Tombol Tutup Modal -->
          <button
            type="button"
            aria-label="Tutup pratinjau"
            class="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl bg-[#090b0e]/80 text-[#99a3b2] hover:text-[#f5f7fa] border border-white/10 cursor-pointer"
            @click="closePreviewModal"
          >
            <i class="fa-solid fa-xmark" />
          </button>

          <!-- Konten Modal: Poster (Kiri) + Ringkasan & Aksi (Kanan) -->
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-5 p-5 sm:p-6">
            <div class="sm:col-span-5">
              <GeometricPoster :film="previewModalFilm" size="lg" class="aspect-[4/4.8]" />
            </div>

            <div class="sm:col-span-7 flex flex-col justify-between gap-4">
              <div class="space-y-3">
                <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-[#c2f066]">
                  {{ previewModalFilm.categoryTrail }}
                </p>
                <h3
                  class="text-2xl font-bold text-[#f5f7fa] leading-tight"
                  style="font-family: var(--font-display)"
                >
                  {{ previewModalFilm.title }}
                </h3>
                <p class="text-xs text-[#99a3b2]">
                  {{ previewModalFilm.year }} · {{ previewModalFilm.duration }} menit · Sutradara {{ previewModalFilm.director }}
                </p>

                <div class="flex items-center gap-3">
                  <span class="inline-flex items-center gap-1.5 rounded-lg bg-[#f7ba45]/15 px-2.5 py-1 text-sm font-bold text-[#f7ba45]">
                    <i class="fa-solid fa-star text-xs" />
                    {{ previewModalFilm.rating.toFixed(1) }} / 10
                  </span>
                  <span class="text-xs text-[#99a3b2]">{{ previewModalFilm.ratingLabel }}</span>
                </div>

                <p class="text-xs sm:text-sm leading-relaxed text-[#d9dee5]">
                  {{ previewModalFilm.synopsis }}
                </p>
              </div>

              <!-- Tombol Aksi Cepat -->
              <div class="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#292f38]">
                <button
                  type="button"
                  class="flex-1 h-10 rounded-xl bg-[#c2f066] px-4 text-xs font-semibold text-[#151a11] hover:brightness-105 cursor-pointer"
                  @click="goDetail"
                >
                  Buka Halaman Film
                </button>
                <button
                  type="button"
                  class="h-10 rounded-xl bg-[#181d25] px-3.5 text-xs font-semibold border transition-colors cursor-pointer"
                  :class="
                    saved
                      ? 'text-[#c2f066] border-[#c2f066]/60'
                      : 'text-[#f5f7fa] border-[#292f38] hover:border-[#c2f066]/40'
                  "
                  @click="toggleWatchlist(previewModalFilm.id)"
                >
                  <i :class="saved ? 'fa-solid fa-check' : 'fa-solid fa-plus'" class="mr-1.5" />
                  {{ saved ? 'Di Watchlist' : 'Watchlist' }}
                </button>
                <button
                  type="button"
                  class="h-10 w-10 rounded-xl bg-[#181d25] text-[#f7ba45] border border-[#292f38] hover:border-[#f7ba45]/60 cursor-pointer"
                  title="Beri Rating"
                  @click="openRate"
                >
                  <i class="fa-solid fa-star" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
