import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  
  // 1. Configuración para el Alias @/ (apunta a la carpeta src)
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  
  // 2. Solución para el error 'outside of Vite serving allow list' 
  //    (específicamente si node_modules está un nivel más arriba)
  server: {
    fs: {
      // Permite a Vite acceder a archivos en el directorio superior. 
      // Esto soluciona la referencia a /home/lautaro/Escritorio/node_modules/vuetify/...
      allow: ['..'],
    }
  }
})