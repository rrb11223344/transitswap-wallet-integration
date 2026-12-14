const { defineConfig } = require('vite')
const vue = require('@vitejs/plugin-vue')
const path = require('path')

// 与 postinstall 共用同一份构建环境自检，保证本地 dev 与 CI 构建条件一致
require('./scripts/env-check.js')

module.exports = defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') }
  },
  server: {
    port: 5173,
    open: true
  },
  build: {
    target: 'es2020',
    sourcemap: false
  }
})
