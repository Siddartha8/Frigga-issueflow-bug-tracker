import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS
    ? '/Frigga-issueflow-bug-tracker/'
    : '/',
  plugins: [react(), tailwindcss()],
})
