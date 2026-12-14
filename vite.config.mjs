import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)

// 与 postinstall 共用同一份构建环境自检，保证本地 dev 与 CI 构建条件一致
require('./env-check.js')

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') }
  },
  server: { port: 5173 },
  build: { target: 'es2020', sourcemap: false }
})
