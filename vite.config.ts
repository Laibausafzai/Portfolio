import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Runs the /api functions during `npm run dev`. Vercel runs them itself in production.
const localApi: Plugin = {
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use(async (req: any, res: any, next) => {
      const route = req.url?.match(/^\/api\/(contact|github)(\?|$)/)?.[1]
      if (!route) return next()
      res.status = (c: number) => { res.statusCode = c; return res }
      res.json = (d: unknown) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(d)) }
      try {
        let raw = ''
        for await (const chunk of req) raw += chunk
        req.body = raw ? JSON.parse(raw) : {}
        const mod = await server.ssrLoadModule(`/api/${route}.ts`)
        await mod.default(req, res)
      } catch (e) { console.error(e); res.status(500).json({ error: 'Server error.' }) }
    })
  },
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return { plugins: [react(), tailwindcss(), localApi] }
})
