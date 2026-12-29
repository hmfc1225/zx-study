import { printApi } from '@/api'
import type { PrintRequest } from '@shared/print'

/** 浏览器端是否运行在桌面外壳里（有窗口控制与系统对话框） */
export function isDesktopShell(): boolean {
  return typeof window !== 'undefined' && Boolean(window.studyAPI?.window)
}

/**
 * 浏览器端保存 PDF：没有系统保存对话框，改为触发布局下载。
 * 先生成打印任务，再取回 PDF 字节转成 Blob 下载。
 */
export async function downloadPdfInBrowser(request: PrintRequest): Promise<void> {
  const { token } = await printApi.preview(request)
  const { pdf } = await printApi.previewPdf(token)
  const binary = atob(pdf)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i)
  const blob = new Blob([bytes], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `正贤学习平台_${request.options.header.title || '试卷'}.pdf`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

/** 浏览器端预览：在新标签页打开打印页面 */
export function openPreviewInBrowser(token: string): void {
  const base = `${window.location.origin}${window.location.pathname}`
  window.open(`${base}#/print?token=${encodeURIComponent(token)}&preview=1`, '_blank')
}
