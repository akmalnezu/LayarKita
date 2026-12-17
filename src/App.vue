<!-- [App.vue] Kerangka utama (root layout) aplikasi LayarKita: mengatur Navbar, konten halaman (router-view), Footer, MobileBottomNav, serta Modal & Toast global. -->
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import MobileBottomNav from '@/components/MobileBottomNav.vue'
import RatingModal from '@/components/RatingModal.vue'
import QuickPreviewModal from '@/components/QuickPreviewModal.vue'
import ToastNotification from '@/components/ToastNotification.vue'

const route = useRoute()

/** Menyembunyikan Navbar/Footer pada halaman khusus seperti Masuk (/masuk) dan Daftar (/daftar) */
const hideShell = computed(() => Boolean(route.meta?.hideShell))
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#090b0e] text-[#f5f7fa] lk-film-grain">
    <!-- Navigasi Atas (Desktop & Tablet) -->
    <AppHeader v-if="!hideShell" />

    <!-- Area Halaman Aktif (berubah sesuai rute di src/router/index.js) -->
    <main class="flex-1 w-full">
      <router-view v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </router-view>
    </main>

    <!-- Footer & Navigasi Bawah Khusus Mobile -->
    <AppFooter v-if="!hideShell" />
    <MobileBottomNav v-if="!hideShell" />

    <!-- Modal & Notifikasi Global (bisa dipicu dari halaman mana saja) -->
    <RatingModal />
    <QuickPreviewModal />
    <ToastNotification />
  </div>
</template>
