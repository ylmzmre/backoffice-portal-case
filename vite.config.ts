import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteCompression from "vite-plugin-compression";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Üretim aşamasında dosyaları Brotli ile sıkıştırarak boyutu küçültür
    viteCompression({ 
      algorithm: "brotliCompress",
      ext: ".br" 
    }),
  ],
  
  // --- TEST YAPILANDIRMASI (Vitest) ---
  // @ts-ignore - Vitest tipleri için
  test: {
    globals: true,           // expect, test gibi fonksiyonları global yapar
    environment: "jsdom",    // Browser ortamını simüle eder (Testing Library için şart)
    setupFiles: "./src/test/setup.ts", // Matcher'ları (toBeInTheDocument vb.) yükler
  },

  // --- BUILD OPTİMİZASYONU ---
  build: {
    minify: "terser", // En agresif kod küçültme yöntemi
    terserOptions: {
      compress: {
        drop_console: true,   // Console.log'ları temizler
        drop_debugger: true,  // Debugger'ları temizler
      },
    },
    rollupOptions: {
      output: {
        // Dev kütüphaneleri ayrı dosyalara bölerek önbellek (cache) performansını artırır
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-query": ["@tanstack/react-query"],
          "vendor-utils": ["xlsx"], // Excel kütüphanesi ağır olduğu için ayrı chunk olmalı
        },
      },
    },
    chunkSizeWarningLimit: 1000, // 500kb sınırını 1mb'a çıkarır
  },

  // --- GELİŞTİRME AYARLARI ---
  server: {
    port: 3000,
    open: true, // Proje çalıştığında tarayıcıyı otomatik açar
  },
});