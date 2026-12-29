import type { PrintHost, PrintJobHandle } from './host'
import type { PrintDocument } from '../../shared/print'

/**
 * 无头打印宿主：用 Puppeteer 加载与 Electron 相同的 /print 页面再导出 PDF。
 *
 * 页面地址由 PRINT_PAGE_BASE 决定，默认指向本机 HTTP 服务。
 * 页面加载后调用 print:ready 完成握手，service.ts 那边才会继续。
 */
export interface PuppeteerHostOptions {
  /** 打印页面基地址，例如 http://127.0.0.1:3000 */
  baseUrl: string
  /** 页面就绪超时（毫秒） */
  readyTimeoutMs?: number
}

export async function createPuppeteerHost(
  options: PuppeteerHostOptions = {
    baseUrl: process.env.PRINT_PAGE_BASE ?? `http://127.0.0.1:${process.env.PORT ?? 3000}`
  }
): Promise<PrintHost> {
  // 运行时按需加载：桌面端不安装 puppeteer 也能正常构建与运行
  let puppeteer: typeof import('puppeteer')
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- 可选依赖按环境懒加载
    puppeteer = require('puppeteer') as typeof import('puppeteer')
  } catch {
    throw new Error(
      '服务端打印需要 puppeteer，请执行 npm install puppeteer（或使用 Docker 镜像，已内置 Chromium）'
    )
  }
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
    // 无头部署时容器可能以 nobody 运行，HOME 不可写；显式指定临时目录
    ...(process.env.PUPPETEER_USER_DATA_DIR
      ? { userDataDir: process.env.PUPPETEER_USER_DATA_DIR }
      : {}),
    ...(process.env.PUPPETEER_EXECUTABLE_PATH
      ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH }
      : {})
  })

  return {
    interactive: false,

    async open({ token, preview }): Promise<PrintJobHandle> {
      const page = await browser.newPage()
      const url = `${options.baseUrl}/#/print?token=${token}${preview ? '&preview=1' : ''}`
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 })

      // 页面会通过 print:ready 通知主进程；这里等待页面完成渲染
      await page
        .waitForFunction(
          "document.fonts.status === 'loaded' && document.querySelector('.print-root') !== null",
          { timeout: options.readyTimeoutMs ?? 20000 }
        )
        .catch(() => undefined)

      return {
        async toPdf({ landscape, pageNumber }): Promise<Buffer> {
          const pdf = await page.pdf({
            format: 'A4',
            landscape,
            printBackground: true,
            preferCSSPageSize: true,
            margin: { top: '0mm', bottom: '0mm', left: '0mm', right: '0mm' },
            displayHeaderFooter: pageNumber,
            headerTemplate: '<span></span>',
            footerTemplate: pageNumber
              ? '<div style="width:100%;text-align:center;font-size:9px;color:#333;font-family:\'Microsoft YaHei\',sans-serif;">第 <span class="pageNumber"></span> 页 共 <span class="totalPages"></span> 页</div>'
              : '<span></span>'
          })
          return Buffer.from(pdf)
        },
        dispose(): void {
          void page.close().catch(() => undefined)
        }
      }
    }
  }
}

export type { PrintDocument }
