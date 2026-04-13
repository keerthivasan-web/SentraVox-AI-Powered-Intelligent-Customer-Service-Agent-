import { Router } from 'express'
import { v4 as uuid } from 'uuid'

// ── TICKETS ────────────────────────────────────────────────────────────────
export const ticketsRouter = Router()

const MOCK_TICKETS = [
  { id: '#TK-0091', title: 'Account locked — multiple failed OTP attempts', user: 'Ravi Kumar', status: 'escalated', priority: 'urgent', category: 'Security', aiHandled: false, createdAt: new Date().toISOString() },
  { id: '#TK-0090', title: 'Refund for cancelled flight booking', user: 'Priya Singh', status: 'ai_resolved', priority: 'high', category: 'Payments', aiHandled: true, createdAt: new Date().toISOString() },
  { id: '#TK-0089', title: 'Change EMI date from 5th to 15th', user: 'Sunita M.', status: 'open', priority: 'medium', category: 'Loans', aiHandled: false, createdAt: new Date().toISOString() },
  { id: '#TK-0088', title: 'UPI payment failed but money debited', user: 'Arjun P.', status: 'ai_resolved', priority: 'high', category: 'UPI', aiHandled: true, createdAt: new Date().toISOString() },
]

ticketsRouter.get('/', (req, res) => {
  const { status, page = '1' } = req.query
  let tickets = MOCK_TICKETS
  if (status && status !== 'all') tickets = tickets.filter((t) => t.status === status)
  res.json({ tickets, total: tickets.length, page: Number(page), totalPages: 1 })
})

ticketsRouter.get('/:id', (req, res) => {
  const ticket = MOCK_TICKETS.find((t) => t.id === req.params.id)
  if (!ticket) return res.status(404).json({ error: 'Ticket not found' })
  return res.json(ticket)
})

ticketsRouter.patch('/:id', (req, res) => {
  res.json({ ...req.body, id: req.params.id, updatedAt: new Date().toISOString() })
})

ticketsRouter.post('/:id/assign', (req, res) => {
  res.json({ ticketId: req.params.id, agentId: req.body.agentId, assignedAt: new Date().toISOString() })
})

// ── ANALYTICS ──────────────────────────────────────────────────────────────
export const analyticsRouter = Router()

analyticsRouter.get('/overview', (_req, res) => {
  res.json({
    ticketsResolved: 2841,
    aiHandledRate: 94,
    avgResponseTime: 1.4,
    csatScore: 4.8,
    costSaved: 420000,
    npsScore: 72,
    activeSessions: 247,
    uptime: 99.98,
  })
})

analyticsRouter.get('/trends', (req, res) => {
  const { period = '6m' } = req.query
  res.json({
    period,
    data: [
      { month: 'Nov', total: 1200, aiResolved: 900, escalated: 120 },
      { month: 'Dec', total: 1450, aiResolved: 1180, escalated: 98 },
      { month: 'Jan', total: 1380, aiResolved: 1250, escalated: 80 },
      { month: 'Feb', total: 1620, aiResolved: 1520, escalated: 64 },
      { month: 'Mar', total: 1890, aiResolved: 1780, escalated: 52 },
      { month: 'Apr', total: 2100, aiResolved: 1974, escalated: 42 },
    ],
  })
})

analyticsRouter.get('/sentiment', (_req, res) => {
  res.json({
    positive: 62, neutral: 24, negative: 14,
    breakdown: { web: 45, mobile: 38, whatsapp: 17 },
  })
})

// ── KNOWLEDGE ──────────────────────────────────────────────────────────────
export const knowledgeRouter = Router()

const KB = [
  { id: '1', title: 'Refund Policy', category: 'Payments', uses: 420, aiUpdated: true, accuracy: 98 },
  { id: '2', title: 'Account Security', category: 'Security', uses: 310, aiUpdated: true, accuracy: 97 },
  { id: '3', title: 'Loan EMI Procedures', category: 'Loans', uses: 280, aiUpdated: false, accuracy: 94 },
  { id: '4', title: 'UPI Troubleshooting', category: 'UPI', uses: 510, aiUpdated: true, accuracy: 99 },
]

knowledgeRouter.get('/', (_req, res) => res.json({ articles: KB, total: KB.length }))
knowledgeRouter.post('/', (req, res) => res.status(201).json({ id: uuid(), ...req.body, aiUpdated: false, accuracy: 85, uses: 0 }))
knowledgeRouter.patch('/:id', (req, res) => res.json({ id: req.params.id, ...req.body, updatedAt: new Date().toISOString() }))
knowledgeRouter.delete('/:id', (req, res) => res.json({ deleted: req.params.id }))

// ── WORKFLOWS ──────────────────────────────────────────────────────────────
export const workflowsRouter = Router()

const WORKFLOWS = [
  { id: 'wf1', name: 'Auto-Refund Processing', active: true, runs: 84 },
  { id: 'wf2', name: 'EMI Reminder Automation', active: true, runs: 212 },
  { id: 'wf3', name: 'Emotion-Aware Escalation', active: true, runs: 5 },
  { id: 'wf4', name: 'Knowledge Base Auto-Update', active: true, runs: 142 },
  { id: 'wf5', name: 'KYC Verification Trigger', active: false, runs: 31 },
]

workflowsRouter.get('/', (_req, res) => res.json({ workflows: WORKFLOWS }))
workflowsRouter.patch('/:id', (req, res) => res.json({ id: req.params.id, ...req.body }))
workflowsRouter.post('/:id/trigger', (req, res) => {
  const wf = WORKFLOWS.find((w) => w.id === req.params.id)
  res.json({ triggered: true, workflowId: req.params.id, name: wf?.name, executionId: uuid() })
})

// ── AUTH ───────────────────────────────────────────────────────────────────
export const authRouter = Router()

authRouter.post('/login', (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' })
  // In production: verify with Supabase/Firebase Auth
  return res.json({
    user: { id: uuid(), name: 'Admin User', email, role: 'admin' },
    token: `sentravox-${uuid()}`,
    expiresIn: 86400,
  })
})

authRouter.post('/logout', (_req, res) => res.json({ success: true }))
authRouter.get('/me', (req, res) => {
  // In production: verify JWT, fetch from DB
  res.json({ id: '1', name: 'Admin User', email: 'admin@sentravox.ai', role: 'admin' })
})

export default ticketsRouter;
