import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    // Bundle aufteilen: React und Animations-Libs ändern sich selten und
    // bleiben so im Browser-Cache, wenn nur Inhalte nachziehen.
    // (Vite 8 / Rolldown erwartet hier eine Funktion statt eines Objekts.)
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
          if (/node_modules\/(motion|framer-motion|motion-dom|motion-utils)\//.test(id)) return 'motion';
          if (/node_modules\/lenis\//.test(id)) return 'scroll';
          return undefined;
        },
      },
    },
  },
});
