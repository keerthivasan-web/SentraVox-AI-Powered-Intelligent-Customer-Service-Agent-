import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { createServer } from 'http'
import { Server as SocketServer } from 'socket.io'
import dotenv from 'dotenv'
import { rateLimit } from 'express-rate-limit'

import chatRoutes from './routes/chat.js'
import ticketsRoutes from './routes/tickets.js'
import analyticsRoutes from './routes/analytics.js'
import knowledgeRoutes from './routes/knowledge.js'
import workflowsRoutes from './routes/workflows.js'
import authRoutes from './routes/auth.js'
import { errorHandler } from './middleware/errorHandler.js'
import { initSocketHandlers } from './services/socketService.js'

dotenv.config()

const app = express()
const httpServer = createServer(app)

// ── Socket.IO ─────────────────────────────────────────────────────────────
export const io = new SocketServer(httpServer, {
  cors: { origin: process.env.FRONTEND_URL ?? 'http://localhost:5173', methods: ['GET', 'POST'] },
})
initSocketHandlers(io)

// ── Middleware ─────────────────────────────────────────────────────────────
app.use(helmet())
app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '10mb' }))
app.use(morgan('dev'))

const limiter = rateLimit({ windowMs: 60_000, max: 120, message: { error: 'Too many requests' } })
app.use('/api/', limiter)

// ── Routes ─────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/tickets', ticketsRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/knowledge', knowledgeRoutes)
app.use('/api/workflows', workflowsRoutes)

// Health check
app.get('/api/health', (_, res) => res.json({
  status: 'ok',
  version: '1.0.0',
  service: 'SentraVox ACSE',
  timestamp: new Date().toISOString(),
  uptime: process.uptime(),
}))

// Error handler
app.use(errorHandler)

// ── Start ──────────────────────────────────────────────────────────────────
const PORT = Number(process.env.PORT ?? 3001)
httpServer.listen(PORT, () => {
  console.log(`\n🚀 SentraVox API running at http://localhost:${PORT}`)
  console.log(`📡 Socket.IO ready`)
  console.log(`🤖 AI Engine: ${process.env.OPENAI_API_KEY ? 'Connected' : 'Mock mode'}\n`)
})

export default app
