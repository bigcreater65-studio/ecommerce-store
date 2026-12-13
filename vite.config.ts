import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Deployed at https://bigcreater65-studio.github.io/ecommerce-store/
export default defineConfig({
  base: '/ecommerce-store/',
  plugins: [react(), tailwindcss()],
})
