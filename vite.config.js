// vite.config.js
export default {
  build: {
    lib: {
      entry: 'src/main.js', // or wherever your entry is
      name: 'QuoteWidget',
      fileName: (format) => `quote-widget.${format}.js`,
      formats: ['umd'],
    },
  },
};
