import { defineConfig } from 'vite';

const backend = 'http://127.0.0.1:8080';
const proxy = { '/api': backend };

export default defineConfig({
  server: { host: 'localhost', port: 3000, strictPort: true, proxy },
  preview: { proxy },
});
