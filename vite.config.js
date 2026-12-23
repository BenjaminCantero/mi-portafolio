import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// La misma página es legible sin JavaScript. El build SSR resuelve las
// capturas con los mismos nombres con hash que el build del navegador.
async function prerender(html, { server }) {
  let entry
  if (server) {
    entry = await server.ssrLoadModule('/src/App.jsx')
  } else {
    await build({
      configFile: false,
      plugins: [react()],
      publicDir: false,
      build: { ssr: 'src/App.jsx', outDir: 'dist-ssr' },
    })
    entry = await import(pathToFileURL(resolve('dist-ssr/App.js')).href)
  }
  const markup = renderToString(createElement(entry.default))
  return html.replace('<!--app-->', () => markup)
}

export default defineConfig({
  plugins: [react(), { name: 'portfolio-html', transformIndexHtml: prerender }],
  build: { sourcemap: false },
})
