<!-- [RegisterView.vue] Halaman Buat Akun Baru (rute '/daftar'): layout split-screen dengan indikator kekuatan kata sandi dan validasi pendaftaran. -->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AuthShowcasePanel from '@/components/AuthShowcasePanel.vue'
import { useFilmStore } from '@/composables/useFilmStore'
import brandEmblem from '@/assets/brand-emblem.svg'

const router = useRouter()
const { films, registerUser } = useFilmStore()

/** 2 film yang dipajang pada panel showcase kiri */
const showcaseFilms = computed(() => [films.value[0], films.value[2]])

// --- STATE FORM PENDAFTARAN ---
const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreed = ref(false)
const errorMsg = ref('')

/** Indikator visual kekuatan kata sandi berdasarkan panjang karakter */
const passwordStrength = computed(() => {
  const len = password.value.length
  if (!len) return { label: '', width: '0%', color: 'bg-transparent' }
  if (len < 6) return { label: 'Lemah', width: '35%', color: 'bg-rose-400' }
  if (len < 10) return { label: 'Cukup kuat', width: '70%', color: 'bg-[#f7ba45]' }
  return { label: 'Sangat kuat', width: '100%', color: 'bg-[#c2f066]' }
})

/** Validasi seluruh kolom pendaftaran lalu buat sesi akun baru */
const handleRegister = () => {
  if (username.value.trim().length < 3) {
    errorMsg.value = 'Nama pengguna minimal 3 karakter.'
    return
  }
  if (!email.value.includes('@')) {
    errorMsg.value = 'Masukkan alamat email yang valid.'
    return
  }
  if (password.value.length < 6) {
    errorMsg.value = 'Kata sandi minimal 6 karakter.'
    return
  }
  if (password.value !== confirmPassword.value) {
    errorMsg.value = 'Konfirmasi kata sandi tidak cocok.'
    return
  }
  if (!agreed.value) {
    errorMsg.value = 'Centang persetujuan Syarat Layanan terlebih dahulu.'
    return
  }

  registerUser({ username: username.value, email: email.value })
  router.push('/ruang-saya')
}
</script>

<template>
  <div class="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#090b0e]">
    <!-- Panel Kiri Dekoratif (Desktop) -->
    <AuthShowcasePanel
      :films="showcaseFilms"
      subtitle="Mulai perjalanan filmmu bersama komunitas, simpan watchlist, dan bagikan ulasan terbaikmu."
      glow-position="bottom-right"
    />

    <!-- Panel Kanan: Form Buat Akun Baru -->
    <div class="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
      <div class="flex items-center justify-between">
        <router-link to="/" class="inline-flex items-center gap-2.5">
          <img :src="brandEmblem" alt="LayarKita" class="h-8 w-8 rounded-[9px]" />
          <span class="text-lg font-bold text-[#f5f7fa]" style="font-family: var(--font-display)">
            layarkita
          </span>
        </router-link>
        <router-link to="/" class="text-xs font-medium text-[#99a3b2] hover:text-[#c2f066]">
          ← Beranda
        </router-link>
      </div>

      <div class="mx-auto w-full max-w-md py-8 space-y-6">
        <div class="space-y-1.5">
          <h1 class="text-2xl sm:text-3xl font-bold text-[#f5f7fa]" style="font-family: var(--font-display)">
            Buat akun baru
          </h1>
          <p class="text-xs sm:text-sm text-[#99a3b2]">
            Bergabung dengan komunitas pecinta film di LayarKita.
          </p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div class="space-y-1.5">
            <label class="block text-xs font-medium text-[#99a3b2]">Nama pengguna</label>
            <input
              v-model="username"
              type="text"
              placeholder="Contoh: akmalnuzulla"
              class="h-11 w-full rounded-xl bg-[#181d25] px-4 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-medium text-[#99a3b2]">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="nama@email.com"
              class="h-11 w-full rounded-xl bg-[#181d25] px-4 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-medium text-[#99a3b2]">Kata sandi</label>
            <input
              v-model="password"
              type="password"
              placeholder="Minimal 6 karakter"
              class="h-11 w-full rounded-xl bg-[#181d25] px-4 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
            />
            <!-- Bar Kekuatan Kata Sandi -->
            <div v-if="password.length" class="flex items-center gap-2 pt-1">
              <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-[#292f38]">
                <div
                  class="h-full transition-all duration-300"
                  :class="passwordStrength.color"
                  :style="{ width: passwordStrength.width }"
                />
              </div>
              <span class="text-[10px] text-[#99a3b2]">{{ passwordStrength.label }}</span>
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-medium text-[#99a3b2]">Konfirmasi kata sandi</label>
            <input
              v-model="confirmPassword"
              type="password"
              placeholder="Ulangi kata sandi"
              class="h-11 w-full rounded-xl bg-[#181d25] px-4 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
            />
          </div>

          <label class="flex items-start gap-2.5 text-xs text-[#99a3b2] cursor-pointer pt-1">
            <input
              v-model="agreed"
              type="checkbox"
              class="mt-0.5 h-4 w-4 rounded border-[#292f38] bg-[#181d25] accent-[#c2f066]"
            />
            <span>Saya menyetujui Syarat Layanan dan Kebijakan Privasi LayarKita.</span>
          </label>

          <p v-if="errorMsg" class="text-xs text-rose-400">
            <i class="fa-solid fa-circle-exclamation mr-1" />{{ errorMsg }}
          </p>

          <button
            type="submit"
            class="h-12 w-full rounded-xl bg-[#c2f066] text-sm font-semibold text-[#151a11] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
          >
            Buat akun
          </button>
        </form>

        <p class="text-center text-xs text-[#99a3b2]">
          Sudah punya akun?
          <router-link to="/masuk" class="font-semibold text-[#c2f066] hover:underline">
            Masuk
          </router-link>
        </p>
      </div>

      <p class="text-center text-[11px] text-[#99a3b2]/70">
        © 2026 LayarKita — Komunitas Review & Katalog Film.
      </p>
    </div>
  </div>
</template>
