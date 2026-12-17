<!-- [FilterSidebar.vue] Komponen panel filter katalog film (Genre, Tahun Rilis, dan Rating Terendah) yang mendukung v-model dua arah. -->
<script setup>
import { RATING_FILTER_OPTIONS } from '@/config/appConfig'

/**
 * Props (menggunakan pola v-model dari CatalogView.vue):
 * - genres: Daftar nama genre yang ditampilkan.
 * - selectedGenre: Genre yang sedang dipilih ('Semua' atau nama genre).
 * - selectedEra: Filter era rilis ('all' | '2020+' | 'before2020').
 * - minRating: Nilai rating minimum (0, 7.5, 8.0, 8.5).
 */
defineProps({
  genres: {
    type: Array,
    required: true
  },
  selectedGenre: {
    type: String,
    default: 'Semua'
  },
  selectedEra: {
    type: String,
    default: 'all'
  },
  minRating: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits([
  'update:selectedGenre',
  'update:selectedEra',
  'update:minRating',
  'reset'
])
</script>

<template>
  <aside class="rounded-2xl bg-[#13171d] p-5 border border-[#292f38] space-y-6">
    <!-- Header Filter + Tombol Reset -->
    <div class="flex items-center justify-between">
      <h2 class="text-sm font-bold text-[#f5f7fa] flex items-center gap-2">
        <i class="fa-solid fa-sliders text-[#c2f066] text-xs" />
        Filter hasil
      </h2>
      <button
        type="button"
        class="text-[11px] font-medium text-[#99a3b2] hover:text-[#c2f066] cursor-pointer"
        @click="emit('reset')"
      >
        Reset
      </button>
    </div>

    <!-- Filter 1: Genre -->
    <div class="space-y-2.5">
      <p class="text-[11px] font-semibold uppercase tracking-wider text-[#99a3b2]">Genre</p>
      <div class="flex flex-col gap-1">
        <button
          v-for="g in ['Semua', ...genres]"
          :key="g"
          type="button"
          class="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
          :class="
            selectedGenre === g
              ? 'bg-[#c2f066]/15 text-[#c2f066] border border-[#c2f066]/35'
              : 'text-[#99a3b2] hover:bg-[#181d25] hover:text-[#f5f7fa] border border-transparent'
          "
          @click="emit('update:selectedGenre', g)"
        >
          <span>{{ g }}</span>
          <span v-if="selectedGenre === g" class="h-1.5 w-1.5 rounded-full bg-[#c2f066]" />
        </button>
      </div>
    </div>

    <!-- Filter 2: Tahun Rilis -->
    <div class="space-y-2.5">
      <p class="text-[11px] font-semibold uppercase tracking-wider text-[#99a3b2]">Tahun rilis</p>
      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          class="rounded-xl py-2 px-2.5 text-xs font-medium border transition-colors cursor-pointer"
          :class="
            selectedEra === '2020+'
              ? 'bg-[#c2f066] text-[#11160d] border-[#c2f066] font-semibold'
              : 'bg-[#181d25] text-[#99a3b2] border-[#292f38] hover:text-[#f5f7fa]'
          "
          @click="emit('update:selectedEra', selectedEra === '2020+' ? 'all' : '2020+')"
        >
          2020+
        </button>
        <button
          type="button"
          class="rounded-xl py-2 px-2.5 text-xs font-medium border transition-colors cursor-pointer"
          :class="
            selectedEra === 'before2020'
              ? 'bg-[#c2f066] text-[#11160d] border-[#c2f066] font-semibold'
              : 'bg-[#181d25] text-[#99a3b2] border-[#292f38] hover:text-[#f5f7fa]'
          "
          @click="emit('update:selectedEra', selectedEra === 'before2020' ? 'all' : 'before2020')"
        >
          Sebelum 2020
        </button>
      </div>
    </div>

    <!-- Filter 3: Rating Terendah (opsi diambil dari src/config/appConfig.js) -->
    <div class="space-y-2.5">
      <p class="text-[11px] font-semibold uppercase tracking-wider text-[#99a3b2]">Rating terendah</p>
      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="opt in RATING_FILTER_OPTIONS"
          :key="opt.value"
          type="button"
          class="rounded-xl py-2 px-2.5 text-xs font-medium border transition-colors cursor-pointer"
          :class="
            minRating === opt.value
              ? 'bg-[#f7ba45]/20 text-[#f7ba45] border-[#f7ba45]/60 font-semibold'
              : 'bg-[#181d25] text-[#99a3b2] border-[#292f38] hover:text-[#f5f7fa]'
          "
          @click="emit('update:minRating', opt.value)"
        >
          {{ opt.label }}
        </button>
      </div>
    </div>
  </aside>
</template>
