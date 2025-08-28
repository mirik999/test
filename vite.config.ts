import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3331,
    host: '0.0.0.0'
  },
  resolve: {
    alias: {
      '@components': '/src/components',
      '@pages': '/src/pages',
      '@assets': '/src/assets',
      '@lib': '/src/lib',
      '@api': '/src/api',
      '@types': '/src/types',
      '@state': '/src/state',
      '@utils': '/src/utils'
    }
  },
  optimizeDeps: {
    exclude: ['js-big-decimal']
  }
});
