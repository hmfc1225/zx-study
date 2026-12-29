import type { IpcResponse } from '@shared/types'

/**
 * 数据访问统一入口。
 *
 * 有 window.studyAPI 时走 Electron IPC（桌面版行为不变）；
 * 没有时（浏览器 / Docker 部署）走同源 HTTP：POST /api/<channel>。
 * 两种宿主返回同样的 { code, message, data } 结构。
 */
export async function invoke<T>(channel: string, payload?: unknown): Promise<T> {
  // Vue 的响应式代理不能直接结构化克隆 / JSON 序列化，先转为普通对象
  const plain = payload === undefined ? undefined : (JSON.parse(JSON.stringify(payload)) as unknown)

  const response = window.studyAPI
    ? ((await window.studyAPI.invoke(channel, plain)) as IpcResponse<T>)
    : await invokeHttp<T>(channel, plain)

  if (!response || response.code !== 200) {
    throw new Error(response?.message || '操作失败，请稍后重试')
  }
  return response.data as T
}

async function invokeHttp<T>(channel: string, payload?: unknown): Promise<IpcResponse<T>> {
  let res: Response
  try {
    res = await fetch(`/api/${encodeURIComponent(channel)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload ?? {})
    })
  } catch {
    throw new Error('无法连接服务，请检查网络后重试')
  }
  if (!res.ok) {
    throw new Error(`服务异常（HTTP ${res.status}）`)
  }
  return (await res.json()) as IpcResponse<T>
}
