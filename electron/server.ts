import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { extname, join, normalize, resolve } from 'node:path'
import { callChannel, collectChannels } from './channel-map'
import type { ChannelMap } from './channel-map'

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wasm': 'application/wasm'
}

function readBody(req: IncomingMessage, limit = 8 * 1024 * 1024): Promise<string> {
  return new Promise((resolveBody, reject) => {
    const chunks: Buffer[] = []
    let size = 0
    req.on('data', (chunk: Buffer) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error('请求体过大'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolveBody(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  const text = JSON.stringify(body)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(text)
  })
  res.end(text)
}

function serveStatic(res: ServerResponse, root: string, pathname: string): boolean {
  const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, '')
  const target = resolve(root, `.${safe === '/' ? '/index.html' : safe}`)
  if (!target.startsWith(resolve(root))) return false
  if (!existsSync(target) || !statSync(target).isFile()) return false
  const data = readFileSync(target)
  res.writeHead(200, {
    'content-type': MIME[extname(target)] ?? 'application/octet-stream',
    'content-length': data.length
  })
  res.end(data)
  return true
}

export interface ServerOptions {
  staticDir: string
  port: number
  host: string
}

export function startHttpServer(options: ServerOptions): () => Promise<void> {
  const channels: ChannelMap = collectChannels()

  const server = createServer((req, res) => {
    void (async () => {
      const url = new URL(req.url ?? '/', 'http://localhost')
      const pathname = decodeURIComponent(url.pathname)

      if (pathname === '/api/health') {
        sendJson(res, 200, { code: 200, message: 'ok', data: { status: 'up' } })
        return
      }

      if (pathname.startsWith('/api/')) {
        const channel = pathname.slice('/api/'.length)
        if (req.method !== 'POST') {
          sendJson(res, 405, { code: 405, message: '仅支持 POST' })
          return
        }
        let payload: unknown
        try {
          const body = await readBody(req)
          payload = body ? JSON.parse(body) : {}
        } catch (error) {
          sendJson(res, 400, {
            code: 400,
            message: error instanceof Error ? error.message : '请求体不是合法 JSON'
          })
          return
        }
        const response = await callChannel(channels, channel, payload)
        sendJson(res, 200, response)
        return
      }

      // 单页应用：非 /api 的路径都回 index.html，交给前端 hash 路由处理
      if (!serveStatic(res, options.staticDir, pathname)) {
        if (!serveStatic(res, options.staticDir, '/index.html')) {
          res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
          res.end('前端资源未构建，请先执行 npm run build:web')
        }
      }
    })().catch((error) => {
      console.error('[server] 请求处理失败：', error)
      if (!res.headersSent) {
        sendJson(res, 500, { code: 500, message: '服务内部错误' })
      } else {
        res.end()
      }
    })
  })

  server.listen(options.port, options.host, () => {
    console.log(
      `[server] 正贤学习平台已启动：http://${options.host}:${options.port} （静态资源 ${options.staticDir}）`
    )
  })

  return () =>
    new Promise<void>((resolveClose) => {
      server.close(() => resolveClose())
    })
}

export { join }
