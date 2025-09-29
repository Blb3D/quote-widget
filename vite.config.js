import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/main.js',
      name: 'QuoteWidget',
      fileName: (format) => `quote-widget.${format}.js`,
      formats: ['umd']
    },
    rollupOptions: {
      external: [],
    }
  }
});
