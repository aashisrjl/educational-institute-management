import { defineConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// https://vitejs.dev/config/
export default defineConfig({
  server: { open: true, port: 20502, host: true },
  preview: { port: 20502 },
  plugins: [react(), svgr()],
  assetsInclude: ['**/*.md'],
  resolve: {
    alias: {
      '@eduPlatform': path.resolve(__dirname, './src'),
    },
  },
});
