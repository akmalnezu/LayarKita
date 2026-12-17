<!-- [AuthShowcasePanel.vue] Komponen panel kiri dekoratif (poster ganda & tagline) yang digunakan bersama di halaman Masuk dan Daftar. -->
<script setup>
import GeometricPoster from './GeometricPoster.vue'

/**
 * Props:
 * - films: Array berisi 2 objek film untuk ditampilkan sebagai poster ganda.
 * - subtitle: Teks deskripsi singkat di bawah judul utama.
 * - glowPosition: Posisi efek cahaya latar ('top-left' atau 'bottom-right').
 */
defineProps({
  films: {
    type: Array,
    required: true
  },
  subtitle: {
    type: String,
    default: 'Temukan film favoritmu, bagikan pendapat jujur, dan lihat rating terbaru dari komunitas LayarKita.'
  },
  glowPosition: {
    type: String,
    default: 'top-left'
  }
})

const highlightTags = ['Katalog film', 'Rating komunitas', 'Watchlist']
</script>

<template>
  <!-- Panel Showcase Editorial (khusus layar Desktop >= 1024px) -->
  <div class="hidden lg:flex lg:col-span-6 relative overflow-hidden flex-col justify-center bg-[#0f1419] p-12 border-r border-[#292f38]">
    <!-- Efek Cahaya Latar (Ambient Glow) -->
    <div
      class="pointer-events-none absolute h-96 w-96 rounded-full bg-[#c2f066]/10 blur-[100px]"
      :class="glowPosition === 'bottom-right' ? '-bottom-24 -right-24' : '-top-24 -left-24'"
    />

    <div class="relative z-10 mx-auto max-w-md space-y-8">
      <!-- Poster Ganda -->
      <div class="grid grid-cols-2 gap-5">
        <GeometricPoster
          v-for="film in films"
          :key="film.id"
          :film="film"
          size="md"
          class="aspect-[4/5]"
        />
      </div>

      <!-- Judul & Deskripsi -->
      <div class="space-y-3">
        <h2
          class="text-3xl font-bold leading-tight text-[#f5f7fa]"
          style="font-family: var(--font-display)"
        >
          Cerita bagus, layak diberi nilai.
        </h2>
        <p class="text-sm leading-relaxed text-[#99a3b2]">
          {{ subtitle }}
        </p>
      </div>

      <!-- Badge Fitur Utama -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in highlightTags"
          :key="tag"
          class="rounded-full bg-[#181d25] px-3.5 py-1.5 text-xs text-[#99a3b2] border border-[#292f38]"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </div>
</template>
