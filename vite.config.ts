import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
/** Two pages: the app (`/`) and the sales landing (`/landing/`), which does not load the 3D engine. */
export default defineConfig({
  build:{rollupOptions:{input:{main:fileURLToPath(new URL('./index.html',import.meta.url)),landing:fileURLToPath(new URL('./landing/index.html',import.meta.url))}}},
});
