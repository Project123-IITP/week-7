import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the Registration Wizard app.
// Uses the official React plugin for Fast Refresh support.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
