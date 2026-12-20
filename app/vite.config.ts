import { defineConfig } from 'vite'

const WORKS_UNDER_PAGES_SUBPATH = './'

export default defineConfig({
  base: WORKS_UNDER_PAGES_SUBPATH,
  server: { port: 5191, strictPort: true },
})
