<!-- [GeometricPoster.vue] Komponen poster film geometris khas LayarKita (bulan, halo, sorotan cahaya) dengan efek miring 3D interaktif saat di-hover. -->
<script setup>
import { ref, computed } from 'vue'

/**
 * Props:
 * - film: Objek film yang berisi `title`, `posterTitle`, `year`, `genre`, `rating`, dan `palette`.
 * - size: Ukuran tipografi poster ('sm' | 'md' | 'lg' | 'hero').
 * - interactive: Aktifkan efek 3D tilt mengikuti posisi kursor (default: true).
 * - showBadge: Tampilkan pil rating di pojok kanan atas poster (default: false).
 */
const props = defineProps({
  film: {
    type: Object,
    required: true
  },
  size: {
    type: String,
    default: 'md'
  },
  interactive: {
    type: Boolean,
    default: true
  },
  showBadge: {
    type: Boolean,
    default: false
  }
})

/** Style dinamis untuk efek perspektif 3D saat kursor bergerak di atas poster */
const tiltStyle = ref({})

const onMouseMove = (e) => {
  if (!props.interactive) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5
  tiltStyle.value = {
    transform: `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.015)`
  }
}

const onMouseLeave = () => {
  tiltStyle.value = {
    transform: 'perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)'
  }
}

/** Menyesuaikan ukuran teks judul poster berdasarkan prop `size` */
const titleSizeClass = computed(() => {
  if (props.size === 'sm') return 'text-sm leading-tight'
  if (props.size === 'lg' || props.size === 'hero') return 'text-xl sm:text-2xl leading-tight'
  return 'text-base sm:text-lg leading-tight'
})
</script>

<template>
  <div
    class="lk-poster-shimmer relative overflow-hidden rounded-xl select-none transition-transform duration-300 ease-out border border-white/10"
    :style="[{ backgroundColor: film.palette.bg }, tiltStyle]"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  >
    <!-- Elemen Bulan Geometris (Kanan Atas) -->
    <div
      class="pointer-events-none absolute -top-[8%] left-[48%] aspect-square w-[72%] rounded-full transition-transform duration-500 group-hover:scale-105"
      :style="{ backgroundColor: film.palette.moon }"
    />

    <!-- Elemen Halo Bertumpuk -->
    <div
      class="pointer-events-none absolute top-[19%] left-[57%] aspect-square w-[48%] rounded-full opacity-85 mix-blend-multiply transition-transform duration-500 group-hover:translate-x-1"
      :style="{ backgroundColor: film.palette.halo }"
    />
    <div
      class="pointer-events-none absolute top-[19%] left-[57%] aspect-square w-[48%] rounded-full opacity-55"
      :style="{ backgroundColor: film.palette.halo }"
    />

    <!-- Garis Sorotan Cahaya Vertikal (Kiri Atas) -->
    <div
      class="pointer-events-none absolute top-[8%] left-[9%] h-[48%] w-[4.5%] rounded-[2px] shadow-sm"
      :style="{ backgroundColor: film.palette.light }"
    />
    <div
      class="pointer-events-none absolute top-[8%] left-[18%] h-[36%] w-[2%] rounded-[1px] opacity-60"
      :style="{ backgroundColor: film.palette.streak }"
    />

    <!-- Badge Rating Opsional -->
    <div
      v-if="showBadge"
      class="absolute top-2.5 right-2.5 z-10 flex items-center gap-1 rounded-full bg-[#090b0e]/80 px-2 py-0.5 text-[11px] font-bold text-[#f7ba45] backdrop-blur-md border border-white/10"
    >
      <i class="fa-solid fa-star text-[9px]" />
      <span>{{ film.rating.toFixed(1) }}</span>
    </div>

    <!-- Gradasi Gelap Bawah + Tipografi Judul & Tahun -->
    <div
      class="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-[#090b0e]/90 via-[#0a0c10]/72 to-transparent px-3.5 pb-3 pt-10 sm:px-4 sm:pb-3.5"
    >
      <p
        class="font-bold tracking-tight text-white whitespace-pre-line drop-shadow-sm"
        :class="titleSizeClass"
        style="font-family: var(--font-display)"
      >
        {{ film.posterTitle || film.title }}
      </p>
      <div class="mt-1 flex items-center justify-between text-[10px] font-medium text-[#d9dde5]/85">
        <span>{{ film.year }}</span>
        <span class="uppercase tracking-wider opacity-75">{{ film.genre }}</span>
      </div>
    </div>
  </div>
</template>
