// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'   // ← this is the new fast one

export default defineConfig({
  plugins: [react()],                        // ← removes all the old slow options
})