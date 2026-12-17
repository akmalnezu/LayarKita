<!-- [RatingModal.vue] Komponen modal pop-up interaktif untuk memberi rating bintang (1–5), memilih tag vibe film, dan mengirim ulasan singkat. -->
<script setup>
import { ref, watch } from 'vue'
import { useFilmStore } from '@/composables/useFilmStore'
import { MOOD_TAGS } from '@/data/films'
import { STAR_LABELS } from '@/config/appConfig'

const { ratingModalFilm, closeRatingModal, addReview } = useFilmStore()

// --- STATE FORM MODAL RATING ---
const selectedStars = ref(5)
const hoverStars = ref(0)
const selectedMood = ref(MOOD_TAGS[0])
const comment = ref('')
const errorMsg = ref('')

/** Reset isi form setiap kali modal dibuka untuk film baru */
watch(ratingModalFilm, (film) => {
  if (!film) return
  selectedStars.value = 5
  hoverStars.value = 0
  selectedMood.value = MOOD_TAGS[0]
  comment.value = ''
  errorMsg.value = ''
})

/** Validasi dan simpan ulasan ke store */
const handleSubmit = () => {
  if (!comment.value.trim() || comment.value.trim().length < 8) {
    errorMsg.value = 'Tulis ulasan minimal 8 karakter agar membantu penonton lain.'
    return
  }

  addReview(ratingModalFilm.value.id, {
    stars: selectedStars.value,
    mood: selectedMood.value,
    comment: comment.value
  })
  closeRatingModal()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="page-fade">
      <div
        v-if="ratingModalFilm"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        @click.self="closeRatingModal"
      >
        <div
          class="w-full max-w-lg overflow-hidden rounded-2xl bg-[#13171d] border border-[#292f38] shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rating-modal-title"
        >
          <!-- Header Modal -->
          <div class="flex items-center justify-between border-b border-[#292f38] px-5 py-4">
            <div class="min-w-0">
              <p class="text-[11px] font-semibold uppercase tracking-wider text-[#c2f066]">
                Beri Rating & Ulasan
              </p>
              <h3 id="rating-modal-title" class="truncate text-lg font-bold text-[#f5f7fa]">
                {{ ratingModalFilm.title }}
              </h3>
            </div>
            <button
              type="button"
              aria-label="Tutup modal"
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#181d25] text-[#99a3b2] hover:text-[#f5f7fa] border border-[#292f38] cursor-pointer"
              @click="closeRatingModal"
            >
              <i class="fa-solid fa-xmark" />
            </button>
          </div>

          <!-- Form Input Rating & Ulasan -->
          <form @submit.prevent="handleSubmit" class="space-y-5 p-5">
            <!-- Pemilih Bintang Interaktif -->
            <div class="flex flex-col items-center gap-2 rounded-xl bg-[#181d25] py-4 border border-[#292f38]">
              <span class="text-xs text-[#99a3b2]">Nilai kamu untuk film ini</span>
              <div class="flex items-center gap-2">
                <button
                  v-for="n in 5"
                  :key="n"
                  type="button"
                  class="text-2xl sm:text-3xl transition-transform hover:scale-115 cursor-pointer"
                  :class="n <= (hoverStars || selectedStars) ? 'text-[#f7ba45]' : 'text-[#323a47]'"
                  @mouseenter="hoverStars = n"
                  @mouseleave="hoverStars = 0"
                  @click="selectedStars = n"
                >
                  <i class="fa-solid fa-star" />
                </button>
              </div>
              <span class="text-xs font-semibold text-[#f7ba45]">
                {{ selectedStars * 2 }}.0 / 10 — {{ STAR_LABELS[selectedStars] }}
              </span>
            </div>

            <!-- Pemilih Vibe / Mood Film -->
            <div class="space-y-2">
              <label class="block text-xs font-medium text-[#99a3b2]">Pilih Vibe Film (Opsional)</label>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="mood in MOOD_TAGS"
                  :key="mood"
                  type="button"
                  class="rounded-full px-3 py-1 text-[11px] font-medium border transition-colors cursor-pointer"
                  :class="
                    selectedMood === mood
                      ? 'bg-[#c2f066] text-[#11160d] border-[#c2f066] font-semibold'
                      : 'bg-[#181d25] text-[#99a3b2] border-[#292f38] hover:text-[#f5f7fa]'
                  "
                  @click="selectedMood = mood"
                >
                  {{ mood }}
                </button>
              </div>
            </div>

            <!-- Textarea Ulasan -->
            <div class="space-y-1.5">
              <label class="block text-xs font-medium text-[#99a3b2]">Ulasan Singkat</label>
              <textarea
                v-model="comment"
                rows="3"
                placeholder="Apa yang paling berkesan dari film ini?"
                class="w-full rounded-xl bg-[#181d25] p-3 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none resize-none"
              />
              <p v-if="errorMsg" class="text-xs text-rose-400">
                <i class="fa-solid fa-circle-exclamation mr-1" />{{ errorMsg }}
              </p>
            </div>

            <!-- Tombol Batal & Kirim -->
            <div class="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                class="h-10 rounded-xl bg-[#181d25] px-4 text-xs font-semibold text-[#99a3b2] hover:text-[#f5f7fa] border border-[#292f38] cursor-pointer"
                @click="closeRatingModal"
              >
                Batal
              </button>
              <button
                type="submit"
                class="h-10 rounded-xl bg-[#c2f066] px-5 text-xs font-semibold text-[#151a11] hover:brightness-105 cursor-pointer"
              >
                Kirim Ulasan
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
