<!-- [FilmDetailView.vue] Halaman Detail Film (rute '/film/:slug'): menampilkan hero sinematik, sinopsis, pemeran, form tulis ulasan, daftar ulasan komunitas, dan film terkait. -->
<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import GeometricPoster from '@/components/GeometricPoster.vue'
import ReviewComposer from '@/components/ReviewComposer.vue'
import ReviewCard from '@/components/ReviewCard.vue'
import MovieCard from '@/components/MovieCard.vue'
import { useFilmStore } from '@/composables/useFilmStore'

const route = useRoute()
const router = useRouter()
const {
  films,
  getFilmBySlug,
  isInWatchlist,
  toggleWatchlist,
  openRatingModal,
  toggleHelpful
} = useFilmStore()

/** Mengambil data film berdasarkan parameter URL `:slug` */
const film = computed(() => getFilmBySlug(String(route.params.slug)) || films.value[0])

/** Status apakah film sudah berada di Watchlist */
const saved = computed(() => (film.value ? isInWatchlist(film.value.id) : false))

/** 4 rekomendasi film lain di bagian bawah halaman */
const relatedFilms = computed(() =>
  films.value.filter((f) => f.id !== film.value?.id).slice(0, 4)
)
</script>

<template>
  <div v-if="film" class="pb-12">
    <!-- Bagian 1: Hero Sinematik dengan Cahaya Latar Dinamis -->
    <section class="relative overflow-hidden border-b border-[#292f38] bg-[#14191b]">
      <div
        class="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
        :style="{ backgroundColor: film.palette.moon }"
      />

      <div class="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
        <!-- Tombol Kembali -->
        <button
          type="button"
          class="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#99a3b2] hover:text-[#c2f066] transition-colors cursor-pointer"
          @click="router.back()"
        >
          <i class="fa-solid fa-arrow-left" />
          <span>Kembali</span>
        </button>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-10 items-start">
          <!-- Poster Film -->
          <div class="sm:col-span-4 lg:col-span-3 max-w-[240px] sm:max-w-none">
            <GeometricPoster :film="film" size="hero" class="aspect-[4/5.2]" />
          </div>

          <!-- Informasi Utama & Tombol Aksi -->
          <div class="sm:col-span-8 lg:col-span-9 flex flex-col gap-4">
            <p class="text-[11px] font-bold uppercase tracking-[0.14em] text-[#c2f066]">
              {{ film.categoryTrail }}
            </p>

            <h1
              class="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-[#f5f7fa]"
              style="font-family: var(--font-display)"
            >
              {{ film.title }}
            </h1>

            <div class="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#99a3b2]">
              <span>{{ film.year }}</span>
              <span>·</span>
              <span>{{ film.duration }} menit</span>
              <span>·</span>
              <span>Sutradara <strong class="text-[#f5f7fa] font-medium">{{ film.director }}</strong></span>
            </div>

            <p class="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#d9dee5]">
              {{ film.synopsis }}
            </p>

            <!-- Ringkasan Rating -->
            <div class="flex flex-wrap items-center gap-4 pt-1">
              <div class="flex items-center gap-2 text-xl sm:text-2xl font-bold text-[#f7ba45]">
                <i class="fa-solid fa-star text-lg" />
                <span>{{ film.rating.toFixed(1) }} / 10</span>
              </div>
              <span class="text-xs text-[#99a3b2]">
                Berdasarkan {{ film.ratingCount.toLocaleString('id-ID') }} rating komunitas
              </span>
            </div>

            <!-- Tombol Beri Rating (Modal) & Watchlist -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                class="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#c2f066] px-6 text-xs sm:text-sm font-semibold text-[#151a11] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                @click="openRatingModal(film)"
              >
                <i class="fa-solid fa-star" />
                <span>Beri rating</span>
              </button>

              <button
                type="button"
                class="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
                :class="
                  saved
                    ? 'bg-[#c2f066]/15 text-[#c2f066] border-[#c2f066]/60'
                    : 'bg-[#181d25] text-[#f5f7fa] border-[#292f38] hover:border-[#c2f066]/40'
                "
                @click="toggleWatchlist(film.id)"
              >
                <i :class="saved ? 'fa-solid fa-check' : 'fa-solid fa-plus'" />
                <span>{{ saved ? 'Tersimpan di Watchlist' : 'Tambah watchlist' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bagian 2: Sinopsis, Form Ulasan, & Ulasan Komunitas -->
    <div class="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-8 sm:pt-10 space-y-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Kolom Kiri: Sinopsis, Pemeran, & Composer Ulasan -->
        <div class="lg:col-span-7 space-y-8">
          <div class="space-y-3">
            <h2 class="text-lg sm:text-xl font-bold text-[#f5f7fa]">Sinopsis</h2>
            <p class="text-sm leading-relaxed text-[#99a3b2]">
              {{ film.synopsis }}
            </p>
            <div class="flex flex-wrap items-center gap-2 pt-2">
              <span
                v-for="actor in film.cast"
                :key="actor"
                class="inline-flex items-center gap-1.5 rounded-full bg-[#181d25] px-3 py-1 text-xs text-[#d9dee5] border border-[#292f38]"
              >
                <i class="fa-regular fa-user text-[10px] text-[#c2f066]" />
                {{ actor }}
              </span>
            </div>
          </div>

          <div class="space-y-3">
            <div>
              <h2 class="text-lg sm:text-xl font-bold text-[#f5f7fa]">Rating & ulasan</h2>
              <p class="text-xs text-[#99a3b2]">Bagaimana menurutmu film ini?</p>
            </div>
            <ReviewComposer :film-id="film.id" />
          </div>
        </div>

        <!-- Kolom Kanan: Kartu Rating Komunitas & Daftar Ulasan -->
        <div class="lg:col-span-5 space-y-5">
          <div class="rounded-2xl bg-[#13171d] p-5 border border-[#292f38] flex items-center justify-between gap-4">
            <div class="space-y-1">
              <p class="text-xs font-medium text-[#99a3b2]">Rating komunitas</p>
              <div class="flex items-baseline gap-3">
                <span class="text-4xl font-bold text-[#f5f7fa]">{{ film.rating.toFixed(1) }}</span>
                <div>
                  <div class="flex items-center gap-1 text-sm text-[#f7ba45]">
                    <i v-for="n in 5" :key="n" class="fa-solid fa-star" />
                  </div>
                  <p class="mt-0.5 text-[11px] text-[#99a3b2]">
                    Berdasarkan {{ film.ratingCount.toLocaleString('id-ID') }} rating
                  </p>
                </div>
              </div>
            </div>
            <span class="rounded-xl bg-[#c2f066]/10 px-3 py-1.5 text-xs font-bold text-[#c2f066]">
              Top Rated
            </span>
          </div>

          <div class="rounded-2xl bg-[#13171d] p-5 border border-[#292f38] space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-semibold text-[#f5f7fa]">
                Ulasan terbaru ({{ film.reviews.length }})
              </h3>
              <i class="fa-regular fa-comments text-[#c2f066]" />
            </div>

            <div class="space-y-3">
              <ReviewCard
                v-for="rev in film.reviews"
                :key="rev.id"
                :review="rev"
                :film-id="film.id"
                @toggle-helpful="toggleHelpful"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Bagian 3: Rekomendasi Film Terkait -->
      <section class="space-y-5 pt-4 border-t border-[#292f38]/60">
        <h2 class="text-lg sm:text-xl font-bold text-[#f5f7fa]">Film lain yang mungkin kamu suka</h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
          <MovieCard v-for="item in relatedFilms" :key="item.id" :film="item" />
        </div>
      </section>
    </div>
  </div>
</template>
