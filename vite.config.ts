import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages project-site URL:
  // https://arkansasio.github.io/bartimaeus-idle-rpg/
  base: '/bartimaeus-idle-rpg/',
  root: '.',
  publicDir: 'assets',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: './index.html'
      }
    },
    // Use Vite's built-in esbuild minifier so the build does not
    // depend on an undeclared optional terser package.
    minify: 'esbuild',
    sourcemap: true,
    emptyOutDir: true
  },
  server: {
    port: 3000,
    open: true
  }
});
