import express from 'express'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { CONFIG } from './config.js'
import githubRouter from './routes/github.js'

const app = express()
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

app.disable('x-powered-by')
app.use(express.json())
app.use('/api/github', githubRouter)

if (existsSync(dist)) {
  app.use(express.static(dist))
  app.use((req, res) => {
    if (req.method === 'GET' && req.accepts('html')) return res.sendFile(path.join(dist, 'index.html'))
    return res.status(404).json({ status: 404, error: 'Ruta no encontrada' })
  })
}

app.listen(CONFIG.PORT, () => console.log(`API disponible en http://localhost:${CONFIG.PORT}`))
