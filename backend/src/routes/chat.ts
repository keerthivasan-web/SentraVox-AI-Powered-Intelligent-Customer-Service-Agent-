import { Router, Request, Response } from 'express'
import { v4 as uuid } from 'uuid'
import { z } from 'zod'
import { processMessage, retrieveContext } from '../services/aiService.js'
import { io } from '../index.js'

const router = Router()

const MessageSchema = z.object({
  message: z.string().min(1).max(2000),
  sessionId: z.string().uuid(),
  history: z.array(z.object({ role: z.string(), content: z.string() })).max(20).optional().default([]),
})

// POST /api/chat/message
router.post('/message', async (req: Request, res: Response) => {
  try {
    const { message, sessionId, history } = MessageSchema.parse(req.body)

    // Retrieve RAG context
    const context = await retrieveContext(message)
    const enrichedHistory = context
      ? [{ role: 'system', content: `Relevant knowledge base context:\n${context}` }, ...history]
      : history

    // Process with AI
    const result = await processMessage(message, enrichedHistory)

    // Store in DB (Supabase) — stub
    const messageRecord = {
      id: uuid(),
      sessionId,
      userMessage: message,
      aiReply: result.reply,
      intent: result.intent,
      sentiment: result.sentiment,
      confidence: result.confidence,
      timestamp: new Date().toISOString(),
    }

    // Emit to socket for real-time dashboard updates
    io.emit('new_message', messageRecord)
    io.emit('sentiment_update', { sessionId, sentiment: result.sentiment, intent: result.intent })

    // If escalation needed, emit alert
    if (result.sentiment === 'frustrated' || result.actionResult?.type === 'escalate') {
      io.emit('escalation_alert', { sessionId, message, intent: result.intent })
    }

    return res.json(result)
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(400).json({ error: 'Invalid request', details: err.errors })
    console.error('Chat error:', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

// POST /api/chat/session
router.post('/session', (_req: Request, res: Response) => {
  const session = {
    id: uuid(),
    status: 'active',
    channel: 'web',
    createdAt: new Date().toISOString(),
  }
  io.emit('session_started', session)
  res.json(session)
})

// GET /api/chat/sessions
router.get('/sessions', (_req: Request, res: Response) => {
  res.json({
    active: 247,
    sessions: [
      { id: uuid(), user: 'Priya Singh', status: 'active', intent: 'Refund Request', sentiment: 'neutral' },
      { id: uuid(), user: 'Ravi Kumar', status: 'escalated', intent: 'Account Security', sentiment: 'frustrated' },
    ],
  })
})

export default router
