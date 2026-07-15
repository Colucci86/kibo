import path from 'path'
import fs from 'fs'
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import os from 'os'
import apiRoutes from './routes'
import { errorHandler } from './middleware/errorHandler'

dotenv.config()

const app = express()
const PORT = Number(process.env.PORT) || 3001
const HOST = process.env.HOST || '0.0.0.0'
const isProd = process.env.NODE_ENV === 'production'
const extraOrigins = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

function isLocalOrLanOrigin(origin: string): boolean {
  try {
    const { hostname } = new URL(origin)
    if (hostname === 'localhost' || hostname === '127.0.0.1') return true
    if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true
    if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true
    if (/^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true
    return false
  } catch {
    return false
  }
}

function isAllowedOrigin(origin: string): boolean {
  if (isLocalOrLanOrigin(origin)) return true
  if (extraOrigins.includes(origin)) return true
  // Render / Railway / Fly hostnames
  try {
    const { hostname } = new URL(origin)
    if (hostname.endsWith('.onrender.com')) return true
    if (hostname.endsWith('.up.railway.app')) return true
    if (hostname.endsWith('.fly.dev')) return true
  } catch {
    return false
  }
  return false
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || isAllowedOrigin(origin)) {
        callback(null, true)
        return
      }
      callback(null, false)
    },
    credentials: true,
  }),
)
app.use(express.json())

app.use('/api', apiRoutes)

// En producción servimos el frontend build desde el mismo servidor
const clientDist = path.resolve(__dirname, '../../frontend/dist')
if (isProd && fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, { maxAge: '1h', index: false }))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      next()
      return
    }
    res.sendFile(path.join(clientDist, 'index.html'), (err) => {
      if (err) next(err)
    })
  })
}

app.use(errorHandler)

function lanAddresses(): string[] {
  const nets = os.networkInterfaces()
  const out: string[] = []
  for (const entries of Object.values(nets)) {
    if (!entries) continue
    for (const net of entries) {
      if (net.family === 'IPv4' && !net.internal) {
        out.push(net.address)
      }
    }
  }
  return out
}

app.listen(PORT, HOST, () => {
  console.log(`KIBO escuchando en http://localhost:${PORT}`)
  if (!isProd) {
    for (const ip of lanAddresses()) {
      console.log(`            LAN → http://${ip}:${PORT}`)
    }
  }
})
