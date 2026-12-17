<!-- [LoginView.vue] Halaman Masuk Akun (rute '/masuk'): layout split-screen dengan panel poster dekoratif di kiri dan form login bervalidasi di kanan. -->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AuthShowcasePanel from '@/components/AuthShowcasePanel.vue'
import GeometricPoster from '@/components/GeometricPoster.vue'
import { useFilmStore } from '@/composables/useFilmStore'
import brandEmblem from '@/assets/brand-emblem.svg'

const router = useRouter()
const { films, loginUser } = useFilmStore()

/** 2 film yang dipajang pada panel showcase kiri */
const showcaseFilms = computed(() => [films.value[0], films.value[2]])

// --- STATE FORM LOGIN ---
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const errorMsg = ref('')

/** Validasi input dan proses masuk ke Ruang Saya */
const handleLogin = () => {
  if (!email.value.trim()) {
    errorMsg.value = 'Masukkan email atau nama pengguna terlebih dahulu.'
    return
  }
  if (password.value.length < 4) {
    errorMsg.value = 'Kata sandi minimal 4 karakter.'
    return
  }
  loginUser({ email: email.value.trim() })
  router.push('/ruang-saya')
}

/** Pintasan masuk cepat untuk demo tanpa perlu mengetik kredensial */
const quickDemoLogin = () => {
  loginUser({ email: 'akmal@layarkita.id', name: 'Akmal' })
  router.push('/ruang-saya')
}
</script>

<template>
  <div class="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#090b0e]">
    <!-- Panel Kiri Dekoratif (Desktop) -->
    <AuthShowcasePanel :films="showcaseFilms" glow-position="top-left" />

    <!-- Panel Kanan: Form Masuk -->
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

      <div class="mx-auto w-full max-w-md py-10 space-y-6">
        <!-- Poster Mini (khusus Mobile & Tablet) -->
        <div class="flex justify-center lg:hidden">
          <GeometricPoster :film="showcaseFilms[0]" size="sm" class="w-28 aspect-[4/5]" />
        </div>

        <div class="space-y-1.5">
          <h1 class="text-2xl sm:text-3xl font-bold text-[#f5f7fa]" style="font-family: var(--font-display)">
            Selamat datang kembali
          </h1>
          <p class="text-xs sm:text-sm text-[#99a3b2]">
            Masuk untuk melanjutkan daftar film dan ulasanmu.
          </p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div class="space-y-1.5">
            <label class="block text-xs font-medium text-[#99a3b2]">Email atau nama pengguna</label>
            <input
              v-model="email"
              type="text"
              placeholder="nama@email.com"
              class="h-12 w-full rounded-xl bg-[#181d25] px-4 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
            />
          </div>

          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <label class="block text-xs font-medium text-[#99a3b2]">Kata sandi</label>
              <button
                type="button"
                class="text-[11px] font-medium text-[#c2f066] hover:underline cursor-pointer"
                @click="quickDemoLogin"
              >
                Masuk demo instan?
              </button>
            </div>
            <div class="relative">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                class="h-12 w-full rounded-xl bg-[#181d25] pl-4 pr-11 text-sm text-[#f5f7fa] placeholder-[#818a99] border border-[#292f38] focus:border-[#c2f066] focus:outline-none"
              />
              <button
                type="button"
                aria-label="Tampilkan atau sembunyikan kata sandi"
                class="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#99a3b2] hover:text-[#f5f7fa] cursor-pointer"
                @click="showPassword = !showPassword"
              >
                <i :class="showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'" />
              </button>
            </div>
          </div>

          <p v-if="errorMsg" class="text-xs text-rose-400">
            <i class="fa-solid fa-circle-exclamation mr-1" />{{ errorMsg }}
          </p>

          <button
            type="submit"
            class="h-12 w-full rounded-xl bg-[#c2f066] text-sm font-semibold text-[#151a11] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
          >
            Masuk ke LayarKita
          </button>
        </form>

        <!-- Pembatas Opsi Google -->
        <div class="relative flex items-center justify-center">
          <div class="h-px w-full bg-[#292f38]" />
          <span class="bg-[#090b0e] px-3 text-[11px] text-[#99a3b2] whitespace-nowrap">
            atau lanjutkan dengan
          </span>
          <div class="h-px w-full bg-[#292f38]" />
        </div>

        <button
          type="button"
          class="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#181d25] text-xs font-semibold text-[#f5f7fa] border border-[#292f38] hover:border-[#c2f066]/50 transition-colors cursor-pointer"
          @click="quickDemoLogin"
        >
          <i class="fa-brands fa-google text-[#c2f066]" />
          <span>Google · Lanjutkan sebagai Akmal</span>
        </button>

        <p class="text-center text-xs text-[#99a3b2]">
          Belum punya akun?
          <router-link to="/daftar" class="font-semibold text-[#c2f066] hover:underline">
            Daftar sekarang
          </router-link>
        </p>
      </div>

      <p class="text-center text-[11px] text-[#99a3b2]/70">
        Dengan masuk, kamu setuju pada Syarat Layanan dan Kebijakan Privasi LayarKita.
      </p>
    </div>
  </div>
</template>
