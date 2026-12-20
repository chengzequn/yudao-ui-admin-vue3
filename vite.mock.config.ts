import { readFileSync } from 'node:fs'
import { resolve as pathResolve } from 'node:path'
import type { ConfigEnv, Plugin, UserConfig } from 'vite'
import { defineConfig } from 'vite'

import baseConfig from './vite.config'
import { createMockPlugin } from './mock/server'

/**
 * 把浏览器端 mock 拦截器注入 index.html，使构建后的静态站点也能返回 mock 数据。
 * 开发模式下它会先于 Vite 中间件拦截 XHR/fetch；生产构建下它是唯一的 mock 入口。
 */
const createBrowserMockPlugin = (): Plugin => ({
  name: 'hash-mock-browser',
  transformIndexHtml: {
    order: 'pre',
    handler() {
      const source = readFileSync(pathResolve(process.cwd(), 'mock/browser-mock.js'), 'utf8')
      return [
        {
          tag: 'script',
          attrs: { type: 'module' },
          children: source,
          injectTo: 'head-prepend'
        }
      ]
    }
  }
})

/**
 * 独立的 Mock 演示配置：复用原 Vite 配置，追加开发中间件与浏览器端 mock。
 * 启动：pnpm vite --config vite.mock.config.ts --mode mock
 */
export default defineConfig((env: ConfigEnv): UserConfig => {
  const config = baseConfig(env) as UserConfig

  return {
    ...config,
    server: {
      ...(config.server ?? {}),
      port: 5173,
      open: false
    },
    plugins: [config.plugins, createMockPlugin(), createBrowserMockPlugin()]
  }
})
