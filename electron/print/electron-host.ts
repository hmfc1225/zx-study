import { join } from 'node:path'
import { app, BrowserWindow, dialog } from 'electron'
import { runtimeConfig } from '../config'
import type { PrintHost, PrintJobHandle } from './host'

/**
 * Electron 宿主：沿用原有的 BrowserWindow + printToPDF 流程。
 * 窗口隐藏时 renderer 依然完整加载，打印页面通过 /print?token= 路由渲染。
 */
export function createElectronPrintHost(): PrintHost {
  return {
    interactive: true,

    async open({ token, preview, onReady }): Promise<PrintJobHandle> {
      const win = new BrowserWindow({
        show: preview,
        width: 980,
        height: 1240,
        minWidth: 720,
        minHeight: 600,
        frame: false,
        title: '打印预览',
        autoHideMenuBar: true,
        backgroundColor: '#ffffff',
        webPreferences: {
          preload: join(__dirname, '../preload/index.js'),
          contextIsolation: true,
          nodeIntegration: false,
          sandbox: false,
          backgroundThrottling: false
        }
      })
      win.setMenuBarVisibility(false)
      win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))

      const hash = `/print?token=${token}${preview ? '&preview=1' : ''}`
      const devUrl = runtimeConfig.rendererUrl
      if (devUrl) {
        void win.loadURL(`${devUrl}#${hash}`)
      } else {
        void win.loadFile(join(__dirname, '../renderer/index.html'), { hash })
      }

      // 页面加载完成后由渲染层再通过 print:ready 握手，双保险避免过早打印
      win.webContents.once('did-finish-load', () => onReady())

      return {
        async toPdf({ landscape, pageNumber }): Promise<Buffer> {
          return await win.webContents.printToPDF({
            pageSize: 'A4',
            landscape,
            printBackground: true,
            preferCSSPageSize: true,
            margins: { top: 0, bottom: 0, left: 0, right: 0 },
            scale: 1,
            displayHeaderFooter: pageNumber,
            headerTemplate: '<span></span>',
            footerTemplate: pageNumber
              ? '<div style="width:100%;text-align:center;font-size:9px;color:#333;font-family:\'Microsoft YaHei\',sans-serif;">第 <span class="pageNumber"></span> 页 共 <span class="totalPages"></span> 页</div>'
              : '<span></span>'
          })
        },
        async print(options): Promise<boolean> {
          return await new Promise<boolean>((resolve) => {
            win.webContents.print(options, (success) => resolve(success))
          })
        },
        dispose(): void {
          if (!win.isDestroyed()) win.destroy()
        }
      }
    },

    async pickDirectory(title: string): Promise<string | null> {
      const result = await dialog.showOpenDialog({
        title,
        properties: ['openDirectory', 'createDirectory']
      })
      if (result.canceled || !result.filePaths[0]) return null
      return result.filePaths[0]
    },

    async pickSavePath(defaultName: string): Promise<string | null> {
      const result = await dialog.showSaveDialog({
        title: '保存 PDF',
        defaultPath: join(app.getPath('downloads'), defaultName),
        filters: [{ name: 'PDF', extensions: ['pdf'] }]
      })
      if (result.canceled || !result.filePath) return null
      return result.filePath
    }
  }
}
