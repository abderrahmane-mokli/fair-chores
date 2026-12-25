import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

// Inline the Vite output so the published page also opens directly from disk.
let html = readFileSync('dist/index.html', 'utf8')
html = html.replace(/<script type="module"[^>]* src="([^"]+)"[^>]*><\/script>/g, (_, src) =>
  '<script type="module">' + readFileSync(join('dist', src.replace(/^\//, '')), 'utf8').replace(/<\/script/gi, '<\\/script') + '</script>')
html = html.replace(/<link rel="stylesheet"[^>]* href="([^"]+)"[^>]*>/g, (_, href) =>
  '<style>' + readFileSync(join('dist', href.replace(/^\//, '')), 'utf8') + '</style>')
mkdirSync('docs', { recursive: true })
writeFileSync('docs/index.html', html)
