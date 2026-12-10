import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for the Eng. Rodina's Tasks app.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
