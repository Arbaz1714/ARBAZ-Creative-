import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'fs'
import path from 'path'

const serveWindowsExternalPlugin = () => {
  return {
    name: 'serve-windows-external',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url.startsWith('/@fs/D:/')) {
          // If the browser is requesting the JS module (e.g. from an import), let Vite handle it
          if (req.url.includes('?import')) {
            return next();
          }

          // req.url is URL encoded, e.g. /@fs/D:/Demo%20Ai/Parfume%20Ads.mp4
          // Decode it and remove /@fs/
          const filePath = decodeURIComponent(req.url.replace('/@fs/', ''))
          
          // Strip query params just in case
          const cleanPath = filePath.split('?')[0]
          
          if (fs.existsSync(cleanPath)) {
            // Very basic range support for video streaming if needed
            const stat = fs.statSync(cleanPath)
            res.setHeader('Content-Type', 'video/mp4')
            res.setHeader('Content-Length', stat.size)
            fs.createReadStream(cleanPath).pipe(res)
            return
          }
        }
        next()
      })
    }
  }
}

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const isVercel = process.env.VERCEL === '1';
const basePath = isGitHubActions && !isVercel ? '/ARBAZ-Creative-/' : '/';

export default defineConfig({
  base: basePath,
  plugins: [react(), serveWindowsExternalPlugin()],
  server: {
    fs: {
      strict: false
    }
  }
})
