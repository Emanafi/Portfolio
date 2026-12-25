import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Most AI crawlers don't run JavaScript, so an empty <div id="root"> is all they'd see.
// On build, render the app to HTML and emit robots.txt, sitemap.xml and llms.txt next to it.
const prerender = () => {
  let files = {}
  let outDir
  return {
    name: 'prerender',
    apply: 'build',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir) },
    async transformIndexHtml(html) {
      const server = await createServer({
        configFile: false,
        mode: 'production',
        logLevel: 'error',
        appType: 'custom',
        plugins: [react()],
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true },
        ssr: { noExternal: ['gsap'] }, // ships ESM that Node won't load directly
      })
      try {
        const page = await server.ssrLoadModule('/src/entry-server.jsx')
        const modified = new Date().toISOString().slice(0, 10)
        files = {
          'robots.txt': page.robotsTxt(),
          'sitemap.xml': page.sitemapXml(modified),
          'llms.txt': page.llmsTxt(),
        }
        const slots = { '<!--seo-->': page.headTags(modified), '<!--app-->': page.render() }
        for (const [slot, value] of Object.entries(slots)) {
          if (!html.includes(slot)) throw new Error(`index.html is missing the ${slot} placeholder`)
          html = html.replace(slot, () => value)
        }
        return html
      } finally {
        await server.close()
      }
    },
    async writeBundle() {
      await Promise.all(Object.entries(files).map(([name, body]) => writeFile(resolve(outDir, name), body)))
    },
  }
}

export default defineConfig({
  plugins: [react(), prerender()],
  build: {
    rollupOptions: {
      output: {
        // keep the heavy libraries in their own cacheable chunks
        manualChunks: {
          three: ['three'],
          motion: ['gsap', 'lenis', 'framer-motion'],
        },
      },
    },
  },
  preview: {
    host: true,
    port: process.env.PORT || 4173,
    allowedHosts: true,
  },
  server: {
    host: true,
    port: 5173,
  },
})
