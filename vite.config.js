/**
 * ============================================================================
 * [vite.config.js] KONFIGURASI BUILD & DEV SERVER VITE
 * ============================================================================
 * File ini berfungsi untuk:
 * 1. Mengaktifkan plugin Vue 3 (@vitejs/plugin-vue) dan Tailwind CSS v4 (@tailwindcss/vite).
 * 2. Mengatur `base: './'` agar file CSS/JS/SVG tetap termuat dengan benar di GitHub Pages.
 * 3. Membuat alias path `@` yang mengarah ke folder `./src` agar import lebih rapi.
 * ============================================================================
 */

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  // Path relatif agar aset tetap termuat dengan benar saat di-deploy ke GitHub Pages
  base: './',

  // Plugin aktif: Vue 3 SFC + Tailwind CSS v4
  plugins: [vue(), tailwindcss()],

  // Alias '@' -> folder './src' (contoh: import App from '@/App.vue')
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
