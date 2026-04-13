import { useState, useRef, useEffect, useCallback } from 'react'
import { Send, Zap, RefreshCw, Bot, User, CheckCircle, AlertCircle, Clock, Mic, Paperclip } from 'lucide-react'
import { useChatStore, type Message, type Sentiment } from '@/store/chatStore'
import { api } from '@/lib/api'
import { v4 as uuid } from 'uuid'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const QUICK_ACTIONS = [
  { label: 'Track my refund', intent: 'refund_track' },
  { label: 'Check loan EMI', intent: 'loan_emi' },
  { label: 'UPI payment failed', intent: 'payment_failed' },
  { label: 'Account locked', intent: 'account_unlock' },
  { label: 'Update KYC', intent: 'kyc_update' },
  { label: 'Reset password', intent: 'password_reset' },
]

const SENTIMENT_CONFIG: Record<Sentiment, { label: string; color: string }> = {
  positive:   { label: 'Positive',   color: 'text-sv-teal' },
  satisfied:  { label: 'Satisfied',  color: 'text-sv-teal' },
  neutral:    { label: 'Neutral',    color: 'text-text-secondary' },
  negative:   { label: 'Negative',   color: 'text-sv-orange' },
  frustrated: { label: 'Frustrated', color: 'text-sv-red' },
}

// ── Mock AI responses when backend unavailable ──────────────────────────────
const MOCK_RESPONSES: Record<string, { reply: string; intent: string; sentiment: Sentiment; action?: string }> = {
  refund: {
    intent: 'Refund Request', sentiment: 'neutral',
    reply: "I found your refund request. **Order #4821** — ₹1,249 refund is being processed. Estimated credit: **2–3 business days** to your registered UPI account.\n\nI've also triggered an automatic notification and created a tracking reference: **REF-82419-X**.",
    action: '✓ Refund workflow triggered via n8n API',
  },
  loan: {
    intent: 'Loan Enquiry', sentiment: 'neutral',
    reply: "Your home loan account shows:\n• **Outstanding:** ₹14,20,000\n• **Next EMI:** ₹18,400 on **5th May 2025**\n• **Status:** No overdue — all clear ✓\n\nWould you like to change the EMI date or get a pre-closure estimate?",
    action: '✓ Loan account data fetched from Supabase',
  },
  upi: {
    intent: 'Payment Issue', sentiment: 'negative',
    reply: "I can see a **failed UPI transaction of ₹999** on your account from 2 hours ago. The amount was debited but not credited to the recipient.\n\nI've raised an **automatic reversal request** — funds will return within 24–48 hours. Your bank reference: **ICICI-REV-29182**.",
    action: '✓ Reversal workflow executed via payment API',
  },
  account: {
    intent: 'Account Security', sentiment: 'frustrated',
    reply: "Your account was locked after **3 failed OTP attempts**. I've detected this as a security concern and flagged it for **priority human review**.\n\nYou'll receive an **account unlock OTP** on your registered mobile (+91 ****7823) within 5 minutes.",
    action: '✓ Escalated to security team + OTP trigger sent',
  },
  password: {
    intent: 'Password Reset', sentiment: 'neutral',
    reply: "I've sent a **secure password reset link** to your registered email. The link expires in **15 minutes**.\n\nFor security, your current active sessions have been invalidated. Need help with anything else?",
    action: '✓ Reset email triggered via Firebase Auth',
  },
  kyc: {
    intent: 'KYC Update', sentiment: 'neutral',
    reply: "Your KYC is **78% complete**. Missing documents:\n• Proof of Address (Aadhaar/Passport)\n• Latest bank statement (last 3 months)\n\nYou can upload them directly in the app. I'll auto-verify using our AI document scanner.",
    action: '✓ KYC status fetched from verification API',
  },
  default: {
    intent: 'General Query', sentiment: 'neutral',
    reply: "I understand your query. Let me look into this using our **knowledge base and RAG system**.\n\nBased on your account details and recent interaction history, I can help you resolve this quickly. Could you provide a bit more detail about your issue?",
  },
}

function detectMockKey(msg: string): string {
  const m = msg.toLowerCase()
  if (m.includes('refund') || m.includes('order') || m.includes('return')) return 'refund'
  if (m.includes('loan') || m.includes('emi') || m.includes('interest')) return 'loan'
  if (m.includes('upi') || m.includes('payment') || m.includes('transfer') || m.includes('failed')) return 'upi'
  if (m.includes('account') || m.includes('locked') || m.includes('block')) return 'account'
  if (m.includes('password') || m.includes('reset') || m.includes('login')) return 'password'
  if (m.includes('kyc') || m.includes('document') || m.includes('verify')) return 'kyc'
  return 'default'
}

function TypingIndicator() {
  return (
    <div className="flex gap-2 items-end">
      <div className="w-7 h-7 rounded-full bg-sv-violet/20 flex items-center justify-center flex-shrink-0">
        <Bot size={13} className="text-sv-violet" />
      </div>
      <div className="msg-bubble-ai flex items-center gap-1 py-3 px-4">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-sv-violet animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}

function MessageBubble({ msg }: { msg: Message }) {
  const isAI = msg.role === 'assistant'
  const lines = msg.content.split('\n')

  const renderContent = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g)
    return parts.map((part, i) =>
      i % 2 === 1 ? <strong key={i} className="font-semibold text-text-primary">{part}</strong> : <span key={i}>{part}</span>
    )
  }

  return (
    <div className={clsx('flex gap-2 items-end animate-slide-up', !isAI && 'flex-row-reverse')}>
      <div className={clsx('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5',
        isAI ? 'bg-sv-violet/20' : 'bg-sv-gold/20')}>
        {isAI
          ? <Bot size={13} className="text-sv-violet" />
          : <User size={13} className="text-sv-gold" />}
      </div>
      <div className={clsx('flex flex-col gap-1', !isAI && 'items-end')}>
        <div className={isAI ? 'msg-bubble-ai' : 'msg-bubble-user'}>
          <div className="text-sm leading-relaxed space-y-1">
            {lines.map((line, i) => (
              <p key={i}>{renderContent(line)}</p>
            ))}
          </div>
          {msg.actionResult && (
            <div className="mt-2 pt-2 border-t border-border flex items-center gap-1.5 text-[11px] font-mono text-sv-teal">
              <CheckCircle size={11} />
              {msg.actionResult.label}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-text-muted">
            {isAI ? 'SentraVox AI' : 'You'} ·{' '}
            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          {msg.confidence && (
            <span className="text-[10px] text-text-muted font-mono">{msg.confidence}% confidence</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ChatPage() {
  const [input, setInput] = useState('')
  const [sessionId] = useState(() => uuid())
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { messages, isLoading, currentIntent, currentSentiment, currentConfidence, addMessage, setLoading, updateMeta, clearChat } = useChatStore()

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, isLoading])

  // Greeting on mount
  useEffect(() => {
    if (messages.length === 0) {
      addMessage({
        id: uuid(), role: 'assistant',
        content: "Hello! I'm **SentraVox AI**, your autonomous support agent.\n\nI can help you with refunds, loan queries, UPI issues, account management, and much more — and I'll take real actions, not just give you generic answers.\n\nHow can I assist you today?",
        timestamp: new Date(),
        intent: 'Greeting', sentiment: 'positive', confidence: 99,
      })
    }
  }, [])

  const sendMessage = useCallback(async (text?: string) => {
    const msg = (text ?? input).trim()
    if (!msg || isLoading) return
    setInput('')

    const userMsg: Message = { id: uuid(), role: 'user', content: msg, timestamp: new Date() }
    addMessage(userMsg)
    setLoading(true)

    const history = messages.map((m) => ({ role: m.role, content: m.content }))

    try {
      const { data } = await api.post('/chat/message', { message: msg, sessionId, history })
      const { reply, intent, sentiment, confidence, actionResult } = data

      updateMeta(intent, sentiment, confidence)
      addMessage({
        id: uuid(), role: 'assistant', content: reply,
        timestamp: new Date(), intent, sentiment, confidence, actionResult,
      })
    } catch {
      // Fallback mock response
      await new Promise((r) => setTimeout(r, 900 + Math.random() * 600))
      const key = detectMockKey(msg)
      const mock = MOCK_RESPONSES[key]
      const confidence = Math.round(85 + Math.random() * 13)

      updateMeta(mock.intent, mock.sentiment, confidence)
      addMessage({
        id: uuid(), role: 'assistant', content: mock.reply,
        timestamp: new Date(), intent: mock.intent, sentiment: mock.sentiment, confidence,
        actionResult: mock.action ? { type: 'info', label: mock.action, success: true } : undefined,
      })
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }, [input, isLoading, messages, sessionId])

  const sentConf = SENTIMENT_CONFIG[currentSentiment] ?? SENTIMENT_CONFIG.neutral

  return (
    <div className="animate-fade-in h-full flex flex-col gap-4" style={{ maxHeight: 'calc(100vh - 110px)' }}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 min-h-0">

        {/* ── Chat panel ─────────────────────────────────────────── */}
        <div className="panel lg:col-span-2 flex flex-col min-h-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-sv-violet/15 rounded-xl flex items-center justify-center">
                <Bot size={16} className="text-sv-violet" />
              </div>
              <div>
                <p className="text-sm font-semibold">SentraVox AI Agent</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="live-dot w-1.5 h-1.5" />
                  <span className="text-[11px] text-sv-teal font-mono">NLP · LLM · RAG · Online</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="badge badge-violet text-[10px]">Session: {sessionId.slice(0, 8)}</span>
              <button onClick={clearChat} className="btn-ghost text-xs py-1 px-2">
                <RefreshCw size={12} /> New session
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 min-h-0">
            {messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
            {isLoading && <TypingIndicator />}
            <div ref={endRef} />
          </div>

          {/* Quick actions */}
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-border flex-shrink-0">
              {QUICK_ACTIONS.map((a) => (
                <button key={a.label} className="action-chip" onClick={() => sendMessage(a.label)}>
                  {a.label}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="mt-3 pt-3 border-t border-border flex gap-2 flex-shrink-0">
            <button className="btn-secondary px-3 py-2 text-xs" title="Attach file">
              <Paperclip size={14} />
            </button>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              className="input-field flex-1"
              placeholder="Type your message... (Enter to send)"
              disabled={isLoading}
            />
            <button className="btn-secondary px-3 py-2 text-xs" title="Voice input">
              <Mic size={14} />
            </button>
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className="btn-primary px-4 py-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send size={14} />
            </button>
          </div>
        </div>

        {/* ── Side panel ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
          {/* Session info */}
          <div className="panel flex-shrink-0">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Session Info</h3>
            <div className="space-y-2.5 text-sm">
              {[
                { label: 'Channel', value: 'Web App', color: 'text-sv-blue' },
                { label: 'Intent', value: currentIntent || 'Detecting...', color: 'text-sv-violet' },
                { label: 'Sentiment', value: sentConf.label, color: sentConf.color },
                { label: 'Confidence', value: currentConfidence ? `${currentConfidence}%` : '—', color: 'text-sv-gold font-mono' },
                { label: 'Messages', value: String(messages.length), color: 'text-text-secondary' },
              ].map((r) => (
                <div key={r.label} className="flex justify-between items-center">
                  <span className="text-text-muted text-xs">{r.label}</span>
                  <span className={clsx('text-xs font-medium', r.color)}>{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="panel flex-shrink-0">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: '💸', label: 'Process Refund', msg: 'Process my refund for order 4821' },
                { icon: '📦', label: 'Track Order', msg: 'Track my latest order' },
                { icon: '🔒', label: 'Unlock Account', msg: 'My account is locked' },
                { icon: '🏦', label: 'Loan EMI', msg: 'Check my loan EMI details' },
                { icon: '📱', label: 'UPI Help', msg: 'My UPI payment failed' },
                { icon: '📄', label: 'KYC Status', msg: 'Check my KYC status' },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => sendMessage(a.msg)}
                  className="flex flex-col items-center gap-1.5 p-2.5 bg-ink-3 border border-border rounded-xl hover:border-sv-gold/40 hover:bg-sv-gold/5 hover:text-sv-gold transition-all text-center cursor-pointer"
                >
                  <span className="text-lg leading-none">{a.icon}</span>
                  <span className="text-[11px] text-text-muted font-medium">{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* AI capabilities */}
          <div className="panel flex-shrink-0">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">AI Capabilities</h3>
            <div className="space-y-2">
              {[
                { label: 'NLP Intent Detection', active: true },
                { label: 'LLM Response Generation', active: true },
                { label: 'RAG Knowledge Retrieval', active: true },
                { label: 'Sentiment Analysis', active: true },
                { label: 'Action Automation (n8n)', active: true },
                { label: 'Self-Learning Loop', active: true },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-2 text-xs">
                  <CheckCircle size={12} className="text-sv-teal flex-shrink-0" />
                  <span className="text-text-muted">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
