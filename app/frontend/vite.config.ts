import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import Sitemap from 'vite-plugin-sitemap';

// Public pages listed in sitemap.xml (the home page is added automatically).
const routes = [
  '/about',
  '/services',
  '/iso-consulting',
  '/digital-solutions',
  '/projects',
  '/clients',
  '/contact',
  '/iso-readiness',
  '/faq',
  '/insights',
  '/verify-certificate',
  '/privacy',
  '/terms',
];

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    Sitemap({
      hostname: 'https://www.pioneersint.com',
      dynamicRoutes: routes,
      readable: true,
      generateRobotsTxt: true,
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: parseInt(process.env.VITE_PORT || '3000'),
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'router-vendor': ['react-router-dom'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
