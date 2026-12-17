<!-- [ToastNotification.vue] Komponen notifikasi melayang (toast) global untuk memberi umpan balik saat menambah watchlist, mengirim ulasan, atau login. -->
<script setup>
import { useFilmStore } from '@/composables/useFilmStore'

const { toast } = useFilmStore()
</script>

<template>
  <Teleport to="body">
    <Transition name="page-fade">
      <div
        v-if="toast.show"
        role="status"
        class="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 rounded-xl bg-[#181d25] px-4 py-3 text-xs font-medium text-[#f5f7fa] border border-[#c2f066]/45 shadow-2xl shadow-black/60"
      >
        <i
          :class="
            toast.type === 'info'
              ? 'fa-solid fa-circle-info text-[#99a3b2]'
              : 'fa-solid fa-circle-check text-[#c2f066]'
          "
        />
        <span>{{ toast.message }}</span>
      </div>
    </Transition>
  </Teleport>
</template>
