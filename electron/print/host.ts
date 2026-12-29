import type { PrintDocument } from '../../shared/print'

/**
 * 打印渲染宿主适配层。
 *
 * - Electron 主进程：用 BrowserWindow + webContents.printToPDF 渲染 /print 页面；
 * - 纯 Node（Docker 里的 HTTP 服务）：用 Puppeteer 加载同一个 /print 页面再 page.pdf()。
 *
 * service.ts 只调用这里的接口，不再直接依赖 BrowserWindow / dialog。
 */
export interface PrintJobHandle {
  /** 把任务页面渲染成 PDF。landscape 与是否显示页码由文档选项决定 */
  toPdf(options: { landscape: boolean; pageNumber: boolean }): Promise<Buffer>
  /** 直接调用系统打印机（仅交互式宿主提供） */
  print?(options: {
    silent: boolean
    printBackground: boolean
    pageSize: { width: number; height: number }
    margins: { marginType: 'default' }
  }): Promise<boolean>
  /** 立即释放页面资源 */
  dispose(): void
}

export interface PrintHost {
  /**
   * 打开打印页面：加载 /print?token=... 页面，页面就绪后回调 onReady。
   * 返回的句柄用于后续 toPdf / dispose。
   */
  open(job: {
    token: string
    preview: boolean
    document: PrintDocument
    onReady: () => void
  }): Promise<PrintJobHandle>

  /** 是否交互式宿主：Electron 有系统保存/打开对话框；无头服务没有 */
  readonly interactive: boolean

  /**
   * 选择输出目录（批量导出用）。无头宿主或取消时返回 null。
   */
  pickDirectory?(title: string): Promise<string | null>

  /**
   * 选择单个 PDF 保存路径。无头宿主返回 null，由调用方决定默认落盘位置。
   */
  pickSavePath?(defaultName: string): Promise<string | null>
}
