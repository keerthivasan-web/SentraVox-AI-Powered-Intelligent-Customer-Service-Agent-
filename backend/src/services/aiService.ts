import OpenAI from 'openai'
import dotenv from 'dotenv'
dotenv.config()

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? '' })
const USE_MOCK = !process.env.OPENAI_API_KEY

// ── Types ──────────────────────────────────────────────────────────────────
export type Sentiment = 'positive' | 'neutral' | 'negative' | 'frustrated' | 'satisfied'

export interface AIResponse {
  reply: string
  intent: string
  sentiment: Sentiment
  confidence: number
  actionResult?: {
    type: string
    label: string
    success: boolean
    data?: Record<string, unknown>
  }
}

// ── System Prompt ──────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are SentraVox AI, an autonomous customer service agent for a Fintech platform.
You are powered by NLP, LLM, RAG (Retrieval-Augmented Generation), and real-time action execution.

Capabilities:
- Process refunds and track orders via API
- Handle UPI payment failures and reversals
- Manage loan EMI queries and changes
- Account unlock, security, and KYC assistance
- Self-learning from every interaction

Respond in this exact JSON format:
{
  "reply": "your helpful response (use **bold** for key details, use \\n for line breaks)",
  "intent": "detected intent category (e.g. Refund Request, Loan Enquiry, Payment Issue)",
  "sentiment": "positive|neutral|negative|frustrated|satisfied",
  "confidence": 95,
  "actionResult": {
    "type": "refund|track|update|escalate|unlock|info",
    "label": "action taken description",
    "success": true
  }
}

Rules:
- Always be empathetic, helpful, and precise
- For financial data, provide specific amounts and timelines
- If you perform an action (refund, unlock, etc.), include actionResult
- If no action performed, omit actionResult
- Keep reply concise but complete
- For frustrated users, acknowledge their frustration first
- Confidence should reflect how certain you are about the intent (50-99)`

// ── Intent Detection ───────────────────────────────────────────────────────
export function detectIntent(message: string): string {
  const m = message.toLowerCase()
  if (m.match(/refund|return|money back|reimburse/)) return 'Refund Request'
  if (m.match(/loan|emi|interest|pre.?closure|mortgage/)) return 'Loan Enquiry'
  if (m.match(/upi|payment|transaction|transfer|failed|debited/)) return 'Payment Issue'
  if (m.match(/account|locked|block|suspend|otp/)) return 'Account Security'
  if (m.match(/password|login|access|sign.?in/)) return 'Password Reset'
  if (m.match(/kyc|document|verification|aadhaar|pan/)) return 'KYC Verification'
  if (m.match(/credit card|debit card|card|cvv/)) return 'Card Services'
  if (m.match(/track|order|delivery|shipment/)) return 'Order Tracking'
  if (m.match(/hi|hello|hey|good morning|help/)) return 'Greeting'
  return 'General Query'
}

// ── Sentiment Analysis ─────────────────────────────────────────────────────
export function analyzeSentiment(message: string): Sentiment {
  const m = message.toLowerCase()
  const frustrated = ['angry', 'terrible', 'worst', 'horrible', 'frustrated', 'unacceptable', 'useless', 'pathetic', '!!', 'scam', 'fraud']
  const negative = ['failed', 'problem', 'issue', 'error', 'not working', 'wrong', 'broken', 'still not', 'again']
  const positive = ['thank', 'great', 'excellent', 'awesome', 'perfect', 'good', 'happy', 'satisfied', 'resolved']
  if (frustrated.some(w => m.includes(w))) return 'frustrated'
  if (negative.some(w => m.includes(w))) return 'negative'
  if (positive.some(w => m.includes(w))) return 'positive'
  return 'neutral'
}

// ── Mock Responses ─────────────────────────────────────────────────────────
const MOCK_RESPONSES: Record<string, AIResponse> = {
  'Refund Request': {
    reply: "I found your refund request. **Order #4821** — ₹1,249 refund is being processed.\n\nEstimated credit: **2–3 business days** to your UPI account.\nTracking reference: **REF-82419-X**",
    intent: 'Refund Request', sentiment: 'neutral', confidence: 94,
    actionResult: { type: 'refund', label: '✓ Refund workflow triggered via n8n API', success: true },
  },
  'Loan Enquiry': {
    reply: "Your home loan account:\n• **Outstanding:** ₹14,20,000\n• **Next EMI:** ₹18,400 on **5th May**\n• **Status:** No overdue — all clear ✓\n\nWould you like to change the EMI date or get a pre-closure estimate?",
    intent: 'Loan Enquiry', sentiment: 'neutral', confidence: 91,
    actionResult: { type: 'info', label: '✓ Loan data fetched from Supabase', success: true },
  },
  'Payment Issue': {
    reply: "I see your **failed UPI transaction of ₹999** (2 hours ago). Amount debited but not credited.\n\nI've raised an **automatic reversal request** — funds return in 24–48 hours.\nBank reference: **ICICI-REV-29182**",
    intent: 'Payment Issue', sentiment: 'negative', confidence: 96,
    actionResult: { type: 'update', label: '✓ Reversal workflow executed via payment API', success: true },
  },
  'Account Security': {
    reply: "Your account was locked after **3 failed OTP attempts**. I've flagged this as a **security concern** and escalated to our security team.\n\nAn unlock OTP will arrive on your registered mobile (+91 ****7823) within 5 minutes.",
    intent: 'Account Security', sentiment: 'frustrated', confidence: 98,
    actionResult: { type: 'escalate', label: '✓ Escalated to security + OTP trigger sent', success: true },
  },
  'Password Reset': {
    reply: "A **secure password reset link** has been sent to your registered email.\n\nThe link expires in **15 minutes**. Your current sessions have been invalidated for security.",
    intent: 'Password Reset', sentiment: 'neutral', confidence: 99,
    actionResult: { type: 'unlock', label: '✓ Reset email triggered via Firebase Auth', success: true },
  },
  'KYC Verification': {
    reply: "Your KYC is **78% complete**. Missing documents:\n• Proof of Address (Aadhaar/Passport)\n• Bank statement (last 3 months)\n\nUpload them in the app — AI will auto-verify within minutes.",
    intent: 'KYC Verification', sentiment: 'neutral', confidence: 88,
    actionResult: { type: 'info', label: '✓ KYC status fetched from verification API', success: true },
  },
  'Greeting': {
    reply: "Hello! I'm **SentraVox AI**, your autonomous support agent.\n\nI can help with refunds, loan queries, UPI issues, account management, and much more — and I take **real actions**, not just give answers.\n\nHow can I assist you today?",
    intent: 'Greeting', sentiment: 'positive', confidence: 99,
  },
  'General Query': {
    reply: "I understand your query. Let me search our **knowledge base** and account records.\n\nBased on your interaction history, I'll resolve this as quickly as possible. Could you share more details about your issue?",
    intent: 'General Query', sentiment: 'neutral', confidence: 72,
  },
}

// ── Main AI Handler ────────────────────────────────────────────────────────
export async function processMessage(
  message: string,
  history: { role: string; content: string }[]
): Promise<AIResponse> {
  const intent = detectIntent(message)
  const sentiment = analyzeSentiment(message)

  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 500))
    return MOCK_RESPONSES[intent] ?? MOCK_RESPONSES['General Query']
  }

  try {
    const messages = [
      { role: 'system' as const, content: SYSTEM_PROMPT },
      ...history.slice(-8).map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      { role: 'user' as const, content: message },
    ]

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 600,
      response_format: { type: 'json_object' },
    })

    const raw = completion.choices[0]?.message?.content ?? '{}'
    const parsed = JSON.parse(raw)

    return {
      reply: parsed.reply ?? 'I apologize, I could not process your request. Please try again.',
      intent: parsed.intent ?? intent,
      sentiment: parsed.sentiment ?? sentiment,
      confidence: parsed.confidence ?? 80,
      actionResult: parsed.actionResult,
    }
  } catch (err) {
    console.error('OpenAI error:', err)
    return MOCK_RESPONSES[intent] ?? MOCK_RESPONSES['General Query']
  }
}

// ── RAG Retrieval (stub — connect your vector store) ─────────────────────
export async function retrieveContext(query: string): Promise<string> {
  // In production: embed query → search Supabase pgvector → return relevant KB chunks
  const mockKB: Record<string, string> = {
    refund: 'Refund policy: Processed within 3-5 business days. UPI refunds in 24-48h.',
    loan: 'EMI changes require 7 days notice. Pre-closure penalty: 2% of outstanding.',
    upi: 'Failed UPI transactions are auto-reversed within 24-48 hours per RBI guidelines.',
    account: 'Account lockout policy: Locked after 3 failed attempts. Unlock via OTP.',
  }
  const key = Object.keys(mockKB).find((k) => query.toLowerCase().includes(k))
  return key ? mockKB[key] : ''
}
