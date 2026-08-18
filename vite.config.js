import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/leksak/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        toys: resolve(__dirname, 'toys.html'),
        workshop: resolve(__dirname, 'workshop.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
