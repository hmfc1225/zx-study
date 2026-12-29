import { join } from 'node:path'

/**
 * 运行期路径解析：Electron 与纯 Node（Docker 中的 HTTP 服务）共用。
 *
 * - Electron：数据目录沿用 app.getPath('userData')，资源目录沿用
 *   app.isPackaged ? process.resourcesPath : <appPath>/build。
 * - 纯 Node：没有 Electron app，改用环境变量
 *     STUDY_DATA_DIR     用户库与题库副本目录，默认 <cwd>/data
 *     STUDY_BUNDLED_DIR  随包资源目录（bank.db / audio / asr / hanzi-writer-data），
 *                        默认 <cwd>/build
 */
export interface RuntimePaths {
  dataDir: string
  bundledDir: string
}

let override: RuntimePaths | null = null

/** server 启动或测试时可显式注入路径 */
export function setRuntimePaths(paths: RuntimePaths): void {
  override = paths
}

type ElectronApp = {
  getPath(name: string): string
  getAppPath(): string
  isPackaged: boolean
}

/**
 * 在纯 Node 环境下 `require('electron')` 返回的是可执行文件路径字符串，
 * 而不是 API 对象，因此必须校验 getPath 是否存在。
 * 注意：`electron` 包的入口在首次 require 时会尝试下载二进制，
 * 纯 Node 环境通过 process.versions.electron 先判断，避免触发下载。
 */
function electronApp(): ElectronApp | null {
  if (process.versions.electron === undefined) return null
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- 仅在 Electron 运行期加载
    const electron = require('electron') as Partial<ElectronApp>
    if (electron && typeof electron.getPath === 'function' && typeof electron.isPackaged === 'boolean') {
      return electron as ElectronApp
    }
    return null
  } catch {
    return null
  }
}

function envDir(name: string, fallback: string): string {
  return process.env[name]?.trim() || fallback
}

export function runtimePaths(): RuntimePaths {
  if (override) return override

  const app = electronApp()
  if (app) {
    const resources = (process as NodeJS.Process & { resourcesPath?: string }).resourcesPath
    return {
      dataDir: app.getPath('userData'),
      bundledDir: app.isPackaged && resources ? resources : join(app.getAppPath(), 'build')
    }
  }

  return {
    dataDir: envDir('STUDY_DATA_DIR', join(process.cwd(), 'data')),
    bundledDir: envDir('STUDY_BUNDLED_DIR', join(process.cwd(), 'build'))
  }
}
