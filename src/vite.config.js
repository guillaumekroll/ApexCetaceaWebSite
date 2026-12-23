import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // PHP local (docker compose up) : API, back-office et images envoyées
  server: { proxy: Object.fromEntries(['/api', '/admin', '/uploads', '/send_contact.php'].map(p => [p, 'http://localhost:8080'])) },
  base: '/',   // le site doit être à la racine du domaine (adresses du type /en/rescue)
})
