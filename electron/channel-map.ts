import type { IpcResponse } from '../shared/types'
import { invokeChannel, registerIpcHandlers } from './ipc'

export type ChannelMap = Map<string, (payload: Record<string, unknown>) => unknown>

/**
 * 把 IPC 渠道表收集出来，供 HTTP 网关按 channel 分发。
 * 业务逻辑完全复用 ipc.ts，不重复实现。
 */
export function collectChannels(): ChannelMap {
  const channels: ChannelMap = new Map()
  registerIpcHandlers((channel, handler) => {
    channels.set(channel, handler)
  })
  return channels
}

export async function callChannel(
  channels: ChannelMap,
  channel: string,
  payload: unknown
): Promise<IpcResponse<unknown>> {
  const handler = channels.get(channel)
  if (!handler) {
    return { code: 404, message: `未知接口：${channel}` }
  }
  return invokeChannel(channel, handler, payload)
}
