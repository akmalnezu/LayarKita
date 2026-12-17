<!-- [MobileBottomNav.vue] Komponen bilah navigasi bawah (Bottom Tab Bar) khusus perangkat Mobile (< 768px) agar terasa seperti aplikasi native. -->
<script setup>
import { useRoute } from 'vue-router'
import { useFilmStore } from '@/composables/useFilmStore'
import { MOBILE_NAV_TABS } from '@/config/appConfig'

const route = useRoute()
const { watchlistIds } = useFilmStore()

/** Mengecek tab aktif berdasarkan rute saat ini */
const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <nav
    class="fixed bottom-0 inset-x-0 z-40 md:hidden lk-glass border-t border-[#292f38] px-2 pb-[env(safe-area-inset-bottom)]"
    aria-label="Navigasi Mobile"
  >
    <div class="grid grid-cols-4 h-16">
      <router-link
        v-for="tab in MOBILE_NAV_TABS"
        :key="tab.to"
        :to="tab.to"
        class="relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors"
        :class="isActive(tab.to) ? 'text-[#c2f066]' : 'text-[#99a3b2]'"
      >
        <span class="relative">
          <i :class="tab.icon" class="text-base" />
          <!-- Badge jumlah film pada tab Watchlist -->
          <span
            v-if="tab.showBadge && watchlistIds.length"
            class="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c2f066] px-1 text-[9px] font-bold text-[#11160d]"
          >
            {{ watchlistIds.length }}
          </span>
        </span>
        <span>{{ tab.label }}</span>

        <!-- Garis indikator aktif di atas tab -->
        <span
          v-if="isActive(tab.to)"
          class="absolute top-0 h-[2px] w-10 rounded-full bg-[#c2f066]"
        />
      </router-link>
    </div>
  </nav>
</template>
