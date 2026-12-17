<!-- [ReviewComposer.vue] Komponen form input inline di halaman Detail Film untuk memberi rating bintang, memilih mood, dan menulis ulasan baru. -->
<script setup>
import { ref } from 'vue'
import { useFilmStore } from '@/composables/useFilmStore'
import { MOOD_TAGS } from '@/data/films'

/** Props: `filmId` (Number) untuk menentukan film mana yang diberi ulasan */
const props = defineProps({
  filmId: {
    type: Number,
    required: true
  }
})

const { addReview } = useFilmStore()

// --- STATE INPUT FORM ULASAN ---
const stars = ref(0)
const hoverStars = ref(0)
const mood = ref(MOOD_TAGS[0])
const comment = ref('')
const error = ref('')

/** Validasi input dan kirim ulasan ke store */
const handleSubmit = () => {
  if (stars.value === 0) {
    error.value = 'Pilih minimal 1 bintang terlebih dahulu.'
    return
  }
  if (comment.value.trim().length < 6) {
    error.value = 'Tulis ulasan singkat minimal 6 karakter.'
    return
  }

  addReview(props.filmId, {
    stars: stars.value,
    mood: mood.value,
    comment: comment.value
  })

  // Reset form setelah berhasil dikirim
  stars.value = 0
  comment.value = ''
  error.value = ''
}
</script>

<template>
  <form
    @submit.prevent="handleSubmit"
    class="rounded-2xl bg-[#13171d] p-5 border border-[#292f38] space-y-4"
  >
    <!-- Baris Atas: Pemilih Bintang + Dropdown Mood -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p class="text-xs font-medium text-[#99a3b2]">Rating kamu</p>
        <div class="mt-1.5 flex items-center gap-1.5">
          <button
            v-for="n in 5"
            :key="n"
            type="button"
            class="text-2xl transition-transform hover:scale-110 cursor-pointer"
            :class="n <= (hoverStars || stars) ? 'text-[#f7ba45]' : 'text-[#343c4a]'"
            @mouseenter="hoverStars = n"
            @mouseleave="hoverStars = 0"
            @click="stars = n; error = ''"
          >
            <i :class="n <= (hoverStars || stars) ? 'fa-solid fa-star' : 'fa-regular fa-star'" />
          </button>
          <span v-if="stars > 0" class="ml-2 text-xs font-bold text-[#f7ba45]">
            {{ stars * 2 }}.0 / 10
          </span>
        </div>
      </div>

      <select
        v-model="mood"
        aria-label="Pilih mood ulasan"
        class="h-9 rounded-xl bg-[#181d25] px-3 text-xs text-[#f5f7fa] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
      >
        <option v-for="tag in MOOD_TAGS" :key="tag" :value="tag">{{ tag }}</option>
      </select>
    </div>

    <!-- Input Teks Ulasan -->
    <div class="space-y-2">
      <input
        v-model="comment"
        type="text"
        maxlength="240"
        placeholder="Tulis ulasan singkat tentang film ini..."
        class="h-11 w-full rounded-xl bg-[#181d25] px-4 text-xs sm:text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none transition-colors"
      />
      <p v-if="error" class="text-xs text-rose-400">
        <i class="fa-solid fa-circle-exclamation mr-1" />{{ error }}
      </p>
    </div>

    <!-- Penghitung Karakter & Tombol Kirim -->
    <div class="flex items-center justify-between gap-3">
      <span class="text-[11px] text-[#99a3b2]">
        {{ comment.length }} / 240 karakter
      </span>
      <button
        type="submit"
        class="h-9 rounded-xl bg-[#c2f066] px-5 text-xs font-semibold text-[#151a11] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
      >
        Kirim ulasan
      </button>
    </div>
  </form>
</template>
