import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const { VITE_API_URL } = process.env;

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: VITE_API_URL,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
});
