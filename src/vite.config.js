import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // PHP local (docker compose up) : API, back-office et images envoyées
  server: { proxy: Object.fromEntries(['/api', '/admin', '/uploads'].map(p => [p, 'http://localhost:8080'])) },
  base: './',   // chemins relatifs — compatible hébergement mutualisé OVH
})
