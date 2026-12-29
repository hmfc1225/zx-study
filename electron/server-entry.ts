import { join } from 'node:path'
import { initDb, closeDb } from './db/connection'
import { setPrintHost } from './print/service'
import { startHttpServer } from './server'
import { createPuppeteerHost } from './print/puppeteer-host'
import type { PrintHost } from './print/host'

/**
 * 纯 Node 入口（Docker 部署用）。
 *
 * 与 Electron 主进程的区别只在三处：
 * 1. 没有 app.getPath('userData') → runtimePaths() 读环境变量；
 * 2. 没有 BrowserWindow → 打印改用 Puppeteer 渲染 /print 页面；
 * 3. 没有 ipcMain → 渠道由 HTTP 网关分发。
 */
async function main(): Promise<void> {
  const port = Number(process.env.PORT ?? 3000)
  const host = process.env.HOST ?? '0.0.0.0'

  initDb()
  console.log('[server] 数据库已初始化')

  // 浏览器缺失或未安装 puppeteer 时不影响服务启动：打印相关的路由会单独报错
  let printHostPromise: Promise<PrintHost> | null = null
  setPrintHost({
    get interactive(): boolean {
      return false
    },
    async open(input) {
      printHostPromise ??= createPuppeteerHost()
      const hostInstance = await printHostPromise
      return hostInstance.open(input)
    }
  })

  const close = startHttpServer({
    staticDir: join(process.cwd(), 'out', 'renderer'),
    port,
    host
  })

  const shutdown = async (): Promise<void> => {
    await close()
    closeDb()
    process.exit(0)
  }
  process.on('SIGINT', () => void shutdown())
  process.on('SIGTERM', () => void shutdown())
}

main().catch((error) => {
  console.error('[server] 启动失败：', error)
  process.exit(1)
})
