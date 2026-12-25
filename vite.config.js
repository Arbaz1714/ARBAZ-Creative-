import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true'
const isVercel = process.env.VERCEL === '1'
const basePath = isGitHubActions && !isVercel ? '/ARBAZ-Creative-/' : '/'

export default defineConfig({
  base: basePath,
  plugins: [react(), tailwindcss()],
})
