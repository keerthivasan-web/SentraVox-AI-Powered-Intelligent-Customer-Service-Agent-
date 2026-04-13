import { create } from 'zustand'

export type MessageRole = 'user' | 'assistant' | 'system'
export type Sentiment = 'positive' | 'neutral' | 'negative' | 'frustrated' | 'satisfied'

export interface ActionResult {
  type: 'refund' | 'track' | 'update' | 'escalate' | 'unlock' | 'info'
  label: string
  data?: Record<string, unknown>
  success: boolean
}

export interface Message {
  id: string
  role: MessageRole
  content: string
  timestamp: Date
  intent?: string
  sentiment?: Sentiment
  confidence?: number
  actionResult?: ActionResult
  isTyping?: boolean
}

export interface Session {
  id: string
  userId: string
  userName: string
  channel: 'web' | 'mobile' | 'whatsapp'
  status: 'active' | 'resolved' | 'escalated'
  createdAt: Date
  intent?: string
  sentiment?: Sentiment
}

interface ChatState {
  messages: Message[]
  session: Session | null
  isLoading: boolean
  currentIntent: string
  currentSentiment: Sentiment
  currentConfidence: number
  addMessage: (msg: Message) => void
  setLoading: (v: boolean) => void
  setSession: (s: Session) => void
  updateMeta: (intent: string, sentiment: Sentiment, confidence: number) => void
  clearChat: () => void
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  session: null,
  isLoading: false,
  currentIntent: 'Detecting...',
  currentSentiment: 'neutral',
  currentConfidence: 0,
  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setLoading: (v) => set({ isLoading: v }),
  setSession: (s) => set({ session: s }),
  updateMeta: (intent, sentiment, confidence) =>
    set({ currentIntent: intent, currentSentiment: sentiment, currentConfidence: confidence }),
  clearChat: () => set({ messages: [], currentIntent: 'Detecting...', currentSentiment: 'neutral', currentConfidence: 0 }),
}))
