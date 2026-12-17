<!-- [AppFooter.vue] Komponen footer utama berisi informasi brand LayarKita, tautan cepat halaman, media sosial, dan ilustrasi kurasi mingguan. -->
<script setup>
import { APP_CONFIG } from '@/config/appConfig'
import brandEmblem from '@/assets/brand-emblem.svg'
import cinemaReel from '@/assets/cinema-reel.svg'

/** Daftar tautan cepat di kolom Eksplorasi (ubah jika ingin menambah rute) */
const footerLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Jelajahi Katalog', to: '/jelajahi' },
  { label: 'Watchlist & Ruang Saya', to: '/ruang-saya' },
  { label: 'Masuk Akun', to: '/masuk' },
  { label: 'Buat Akun Baru', to: '/daftar' }
]

/** Daftar ikon media sosial */
const socialLinks = [
  { label: 'Instagram', icon: 'fa-brands fa-instagram', href: '#' },
  { label: 'X Twitter', icon: 'fa-brands fa-x-twitter', href: '#' },
  { label: 'YouTube', icon: 'fa-brands fa-youtube', href: '#' }
]
</script>

<template>
  <footer class="mt-16 border-t border-[#292f38] bg-[#0c0f14] pb-24 md:pb-10 pt-12">
    <div class="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-12">
        <!-- Kolom 1: Brand & Media Sosial -->
        <div class="md:col-span-5 flex flex-col gap-4">
          <div class="flex items-center gap-3">
            <img :src="brandEmblem" alt="LayarKita" class="h-9 w-9 rounded-[10px]" />
            <div>
              <p class="text-lg font-bold text-[#f5f7fa]" style="font-family: var(--font-display)">
                {{ APP_CONFIG.brandFirst }}<span class="text-[#c2f066]">{{ APP_CONFIG.brandAccent }}</span>
              </p>
              <p class="text-[11px] text-[#99a3b2]">{{ APP_CONFIG.tagline }}</p>
            </div>
          </div>

          <p class="max-w-sm text-xs leading-relaxed text-[#99a3b2]">
            {{ APP_CONFIG.description }}
          </p>

          <div class="flex items-center gap-2.5 pt-1">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              :aria-label="social.label"
              class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#181d25] text-[#99a3b2] border border-[#292f38] hover:border-[#c2f066] hover:text-[#c2f066] transition-colors"
            >
              <i :class="social.icon" class="text-sm" />
            </a>
          </div>
        </div>

        <!-- Kolom 2: Tautan Navigasi Cepat -->
        <div class="md:col-span-3 flex flex-col gap-3">
          <h4 class="text-xs font-semibold uppercase tracking-wider text-[#c2f066]">Eksplorasi</h4>
          <ul class="flex flex-col gap-2.5 text-xs text-[#99a3b2]">
            <li v-for="link in footerLinks" :key="link.to">
              <router-link :to="link.to" class="hover:text-[#f5f7fa] transition-colors">
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Kolom 3: Kartu Kurasi Mingguan -->
        <div class="md:col-span-4">
          <div class="flex items-center gap-4 rounded-2xl bg-[#13171d] p-4 border border-[#292f38]">
            <img :src="cinemaReel" alt="Cinema Reel" class="h-16 w-16 shrink-0" />
            <div class="space-y-1">
              <p class="text-xs font-semibold text-[#f5f7fa]">Kurasi Mingguan Komunitas</p>
              <p class="text-[11px] leading-relaxed text-[#99a3b2]">
                Setiap minggu kami merangkum film dengan rating tertinggi dan obrolan paling hangat.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Baris Copyright Bawah -->
      <div class="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#292f38]/70 pt-6 text-[11px] text-[#99a3b2]">
        <p>{{ APP_CONFIG.copyright }}</p>
        <p class="flex items-center gap-1.5">
          <i class="fa-solid fa-film text-[#c2f066]" />
          Responsif untuk Mobile, Tablet & Desktop
        </p>
      </div>
    </div>
  </footer>
</template>
