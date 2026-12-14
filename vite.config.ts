import { defineConfig } from 'vite';

const page = (file: string) => new URL(file, import.meta.url).pathname;

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        en: page('./en.html'),
        impressum: page('./impressum.html'),
        datenschutz: page('./datenschutz.html'),
      },
    },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
});
