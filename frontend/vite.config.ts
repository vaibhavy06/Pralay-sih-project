import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: { chunkSizeWarningLimit: 900, rollupOptions: { output: { manualChunks: { react: ['react','react-dom','react-router-dom'], charts: ['recharts'], three: ['three'], map: ['maplibre-gl'], flow: ['@xyflow/react'] } } } },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8001',
        changeOrigin: true,
        ws: true
      }
    }
  }
})
