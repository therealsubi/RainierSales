import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/RainierSales/',
  plugins: [react()],
  build: {
    outDir: 'build',
    emptyOutDir: false,
  },
})
