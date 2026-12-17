/**
 * ============================================================================
 * [main.js] TITIK MASUK (ENTRY POINT) APLIKASI VUE 3
 * ============================================================================
 * File ini berfungsi untuk:
 * 1. Membuat instance aplikasi Vue 3 dari komponen root App.vue.
 * 2. Mendaftarkan Vue Router (src/router/index.js) untuk navigasi 6 halaman.
 * 3. Memuat stylesheet global Tailwind CSS (src/assets/main.css).
 * 4. Menempelkan (mount) aplikasi ke elemen `<div id="app">` di index.html.
 * ============================================================================
 */

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

createApp(App).use(router).mount('#app')
