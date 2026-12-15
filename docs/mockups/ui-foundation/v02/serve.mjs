import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { extname, resolve, sep } from 'node:path'

const root = fileURLToPath(new URL('./dist', import.meta.url))
const port = 4172
const mimeTypes = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' }

const server = createServer(async (request, response) => {
  try {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end()
      return
    }

    const path = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname)
    const isPage = path === '/' || /^\/PersonalHub(?:\/[^.\\]*)?$/.test(path)
    const target = resolve(root, isPage ? 'index.html' : '.' + path)
    if (!target.startsWith(root + sep)) {
      response.writeHead(404).end()
      return
    }

    const body = await readFile(target)
    response.writeHead(200, { 'Content-Type': mimeTypes[extname(target)] ?? 'application/octet-stream' })
    response.end(request.method === 'HEAD' ? undefined : body)
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : 404).end()
  }
})

server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE' ? 'Port 4172 is already in use.' : error.message)
  process.exitCode = 1
})
server.listen(port, '127.0.0.1', () => {
  console.log('Personal Hub v02: http://127.0.0.1:4172/PersonalHub/WorkManagement/Dashboard')
})
