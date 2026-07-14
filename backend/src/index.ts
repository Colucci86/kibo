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

function isLocalOrLanOrigin(origin: string): boolean {
  try {
    const { hostname } = new URL(origin)
    if (hostname === 'localhost' || hostname === '127.0.0.1') return true
    // Redes privadas comunes (Wi‑Fi en casa)
    if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true
    if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true
    if (/^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true
    return false
  } catch {
    return false
  }
}

app.use(
  cors({
    origin(origin, callback) {
      // Requests sin Origin (health checks, curl) o desde LAN/local
      if (!origin || isLocalOrLanOrigin(origin)) {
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
  console.log(`KIBO backend escuchando en http://localhost:${PORT}`)
  for (const ip of lanAddresses()) {
    console.log(`               LAN → http://${ip}:${PORT}`)
  }
})
