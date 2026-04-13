import { useState } from 'react'
import { Search, Filter, Plus, ArrowUpRight, Clock, CheckCircle2, AlertTriangle, Bot, ChevronDown } from 'lucide-react'
import clsx from 'clsx'

type TicketStatus = 'all' | 'open' | 'ai_resolved' | 'escalated' | 'closed'
type Priority = 'urgent' | 'high' | 'medium' | 'low'

interface Ticket {
  id: string
  title: string
  user: string
  channel: 'web' | 'mobile' | 'whatsapp'
  status: 'open' | 'ai_resolved' | 'escalated' | 'closed'
  priority: Priority
  category: string
  createdAt: string
  aiHandled: boolean
  sentiment: string
}

const TICKETS: Ticket[] = [
  { id: '#TK-0091', title: 'Account locked — multiple failed OTP attempts', user: 'Ravi Kumar', channel: 'web', status: 'escalated', priority: 'urgent', category: 'Security', createdAt: '8m ago', aiHandled: false, sentiment: 'frustrated' },
  { id: '#TK-0090', title: 'Refund not processed for cancelled flight booking', user: 'Priya Singh', channel: 'mobile', status: 'ai_resolved', priority: 'high', category: 'Payments', createdAt: '15m ago', aiHandled: true, sentiment: 'neutral' },
  { id: '#TK-0089', title: 'Change EMI date from 5th to 15th of month', user: 'Sunita Mehta', channel: 'web', status: 'open', priority: 'medium', category: 'Loans', createdAt: '32m ago', aiHandled: false, sentiment: 'neutral' },
  { id: '#TK-0088', title: 'UPI payment failed but amount was debited', user: 'Arjun Patel', channel: 'whatsapp', status: 'ai_resolved', priority: 'high', category: 'UPI', createdAt: '45m ago', aiHandled: true, sentiment: 'negative' },
  { id: '#TK-0087', title: 'KYC documents rejected — re-upload needed', user: 'Meera Tiwari', channel: 'web', status: 'open', priority: 'medium', category: 'KYC', createdAt: '1h ago', aiHandled: false, sentiment: 'neutral' },
  { id: '#TK-0086', title: 'Home loan pre-closure penalty calculation query', user: 'Karan Malhotra', channel: 'mobile', status: 'ai_resolved', priority: 'low', category: 'Loans', createdAt: '1h ago', aiHandled: true, sentiment: 'positive' },
  { id: '#TK-0085', title: 'Duplicate transaction charged twice on credit card', user: 'Deepa Rao', channel: 'web', status: 'escalated', priority: 'urgent', category: 'Payments', createdAt: '2h ago', aiHandled: false, sentiment: 'frustrated' },
  { id: '#TK-0084', title: 'Password reset OTP not received on mobile', user: 'Vikram Nair', channel: 'web', status: 'closed', priority: 'low', category: 'Account', createdAt: '3h ago', aiHandled: true, sentiment: 'neutral' },
]

const STATUS_CONFIG = {
  open: { label: 'Open', badge: 'badge-blue', icon: Clock },
  ai_resolved: { label: 'AI Resolved', badge: 'badge-teal', icon: Bot },
  escalated: { label: 'Escalated', badge: 'badge-red', icon: AlertTriangle },
  closed: { label: 'Closed', badge: 'badge-gold', icon: CheckCircle2 },
}

const PRIORITY_CONFIG = {
  urgent: 'text-sv-red',
  high: 'text-sv-orange',
  medium: 'text-sv-gold',
  low: 'text-text-muted',
}

const TABS: { key: TicketStatus; label: string; count: number }[] = [
  { key: 'all', label: 'All', count: 48 },
  { key: 'open', label: 'Open', count: 12 },
  { key: 'ai_resolved', label: 'AI Resolved', count: 31 },
  { key: 'escalated', label: 'Escalated', count: 5 },
  { key: 'closed', label: 'Closed', count: 0 },
]

export default function TicketsPage() {
  const [activeTab, setActiveTab] = useState<TicketStatus>('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Ticket | null>(null)

  const filtered = TICKETS.filter((t) => {
    const matchTab = activeTab === 'all' || t.status === activeTab
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.user.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchSearch
  })

  return (
    <div className="animate-fade-in space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Open', value: '12', color: 'text-sv-blue', bg: 'bg-sv-blue/5' },
          { label: 'AI Handling', value: '31', color: 'text-sv-violet', bg: 'bg-sv-violet/5' },
          { label: 'Escalated', value: '5', color: 'text-sv-red', bg: 'bg-sv-red/5' },
          { label: 'Resolved Today', value: '142', color: 'text-sv-teal', bg: 'bg-sv-teal/5' },
        ].map((s) => (
          <div key={s.label} className={clsx('stat-card', s.bg)}>
            <p className="text-xs text-text-muted uppercase tracking-wider mb-2">{s.label}</p>
            <p className={clsx('text-2xl font-bold font-mono', s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Ticket list */}
        <div className="panel lg:col-span-2 flex flex-col gap-3">
          {/* Toolbar */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                className="input-field pl-8 text-xs"
                placeholder="Search tickets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="btn-secondary text-xs py-2 px-3"><Filter size={13} /> Filter</button>
            <button className="btn-primary text-xs py-2 px-3"><Plus size={13} /> New</button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-ink-3 rounded-lg p-1 border border-border">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                  activeTab === tab.key
                    ? 'bg-sv-gold text-ink font-semibold'
                    : 'text-text-muted hover:text-text-primary'
                )}
              >
                {tab.label}
                <span className={clsx('text-[10px] font-mono px-1 rounded', activeTab === tab.key ? 'bg-ink/20' : 'bg-ink-4')}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* List */}
          <div className="space-y-2 overflow-y-auto" style={{ maxHeight: '520px' }}>
            {filtered.map((t) => {
              const sc = STATUS_CONFIG[t.status]
              return (
                <div
                  key={t.id}
                  onClick={() => setSelected(t)}
                  className={clsx(
                    'ticket-row',
                    selected?.id === t.id && 'border-sv-gold/40 bg-sv-gold/5'
                  )}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={clsx('badge', sc.badge, 'text-[10px]')}>
                        <sc.icon size={9} className="inline mr-1" />
                        {sc.label}
                      </span>
                      <span className={clsx('text-[10px] font-semibold uppercase', PRIORITY_CONFIG[t.priority])}>
                        {t.priority}
                      </span>
                      <span className="text-[10px] text-text-muted font-mono">{t.id}</span>
                    </div>
                    <p className="text-sm font-medium text-text-primary truncate">{t.title}</p>
                    <p className="text-xs text-text-muted mt-0.5">{t.user} · {t.category} · {t.channel}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-text-muted">{t.createdAt}</p>
                    {t.aiHandled && (
                      <div className="flex items-center gap-1 justify-end mt-1">
                        <Bot size={10} className="text-sv-violet" />
                        <span className="text-[10px] text-sv-violet">AI</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Ticket detail */}
        <div className="panel">
          {selected ? (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-start justify-between">
                <div>
                  <span className={clsx('badge', STATUS_CONFIG[selected.status].badge, 'text-[10px] mb-2 inline-block')}>
                    {STATUS_CONFIG[selected.status].label}
                  </span>
                  <p className="text-sm font-semibold leading-snug">{selected.title}</p>
                </div>
              </div>

              <div className="space-y-2 text-xs border-t border-border pt-3">
                {[
                  { label: 'Ticket ID', value: selected.id },
                  { label: 'User', value: selected.user },
                  { label: 'Channel', value: selected.channel },
                  { label: 'Category', value: selected.category },
                  { label: 'Priority', value: selected.priority },
                  { label: 'Sentiment', value: selected.sentiment },
                  { label: 'AI Handled', value: selected.aiHandled ? 'Yes' : 'No' },
                  { label: 'Created', value: selected.createdAt },
                ].map((r) => (
                  <div key={r.label} className="flex justify-between">
                    <span className="text-text-muted">{r.label}</span>
                    <span className="text-text-secondary font-medium">{r.value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-sv-violet/10 border border-sv-violet/20 rounded-lg p-3 text-xs text-text-muted leading-relaxed">
                <span className="text-sv-violet font-semibold">AI Analysis: </span>
                Intent detected as <em>{selected.category} query</em>. Sentiment is <em>{selected.sentiment}</em>.
                {selected.aiHandled ? ' Resolved autonomously via knowledge base + workflow.' : ' Queued for agent review.'}
              </div>

              <div className="flex flex-col gap-2">
                <button className="btn-primary text-xs w-full py-2">Open in Chat <ArrowUpRight size={12} /></button>
                {selected.status === 'open' && (
                  <button className="btn-secondary text-xs w-full py-2">Escalate to Agent</button>
                )}
                <button className="btn-ghost text-xs w-full py-2 justify-center border border-border rounded-lg">
                  Mark Resolved
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-12 h-12 bg-ink-3 rounded-2xl flex items-center justify-center mb-3">
                <CheckCircle2 size={20} className="text-text-muted" />
              </div>
              <p className="text-sm text-text-muted">Select a ticket to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
