<!-- [ReviewCard.vue] Komponen kartu ulasan komunitas: menampilkan avatar pengulas, bintang, badge mood, komentar, dan tombol upvote "Membantu". -->
<script setup>
/**
 * Props:
 * - review: Objek ulasan (`id`, `author`, `avatarBg`, `stars`, `mood`, `comment`, `date`, `helpful`, `likedByMe`).
 * - filmId: ID film pemilik ulasan untuk keperluan toggle upvote.
 */
defineProps({
  review: {
    type: Object,
    required: true
  },
  filmId: {
    type: Number,
    required: true
  }
})

/** Event ketika pengguna menekan tombol "Membantu" */
const emit = defineEmits(['toggle-helpful'])
</script>

<template>
  <article class="flex gap-3.5 rounded-xl bg-[#181d25]/70 p-3.5 border border-[#292f38]/70">
    <!-- Avatar Inisial Pengulas -->
    <div
      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-[#c2f066] border border-white/10"
      :style="{ backgroundColor: review.avatarBg || '#253129' }"
    >
      {{ review.author.charAt(0).toUpperCase() }}
    </div>

    <!-- Isi Ulasan -->
    <div class="flex-1 min-w-0 space-y-1.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="text-xs font-semibold text-[#f5f7fa]">{{ review.author }}</span>
          <span class="flex items-center gap-0.5 text-[11px] text-[#f7ba45]">
            <i v-for="n in review.stars" :key="n" class="fa-solid fa-star" />
          </span>
          <span
            v-if="review.mood"
            class="rounded-full bg-[#c2f066]/10 px-2 py-0.5 text-[10px] font-medium text-[#c2f066]"
          >
            {{ review.mood }}
          </span>
        </div>
        <span class="text-[10px] text-[#99a3b2]">{{ review.date }}</span>
      </div>

      <p class="text-xs leading-relaxed text-[#d9dee5]">
        {{ review.comment }}
      </p>

      <!-- Tombol Interaktif Upvote "Membantu" -->
      <div class="pt-1">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] transition-colors cursor-pointer"
          :class="
            review.likedByMe
              ? 'bg-[#c2f066]/15 text-[#c2f066]'
              : 'text-[#99a3b2] hover:bg-white/5 hover:text-[#f5f7fa]'
          "
          @click="emit('toggle-helpful', filmId, review.id)"
        >
          <i class="fa-regular fa-thumbs-up" />
          <span>Membantu ({{ review.helpful }})</span>
        </button>
      </div>
    </div>
  </article>
</template>
