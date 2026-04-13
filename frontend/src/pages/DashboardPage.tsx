import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, Clock, Star, Zap, CheckCircle2, AlertTriangle, ArrowUpRight, Users, MessageSquare } from 'lucide-react'
import clsx from 'clsx'

const volumeData = [
  { day: 'Mon', resolved: 380, escalated: 18 },
  { day: 'Tue', resolved: 420, escalated: 12 },
  { day: 'Wed', resolved: 390, escalated: 22 },
  { day: 'Thu', resolved: 460, escalated: 9 },
  { day: 'Fri', resolved: 510, escalated: 15 },
  { day: 'Sat', resolved: 320, escalated: 28 },
  { day: 'Sun', resolved: 290, escalated: 14 },
]

const trendData = [
  { month: 'Nov', total: 1200, aiResolved: 900 },
  { month: 'Dec', total: 1450, aiResolved: 1180 },
  { month: 'Jan', total: 1380, aiResolved: 1250 },
  { month: 'Feb', total: 1620, aiResolved: 1520 },
  { month: 'Mar', total: 1890, aiResolved: 1780 },
  { month: 'Apr', total: 2100, aiResolved: 1974 },
]

const recentTickets = [
  { id: '#TK-0091', title: 'Account locked — multiple failed OTP attempts', user: 'Ravi Kumar', tag: 'Urgent', color: 'red', time: '8m ago' },
  { id: '#TK-0090', title: 'Refund for cancelled flight booking', user: 'Priya Singh', tag: 'AI Resolved', color: 'teal', time: '2m ago' },
  { id: '#TK-0089', title: 'Change EMI date from 5th to 15th', user: 'Sunita M.', tag: 'Open', color: 'blue', time: '15m ago' },
  { id: '#TK-0088', title: 'UPI payment failed but money debited', user: 'Arjun P.', tag: 'AI Resolved', color: 'teal', time: '22m ago' },
]

const activity = [
  { color: 'sv-violet', text: 'AI resolved refund query for Deepa R.', time: 'just now' },
  { color: 'sv-teal', text: 'Workflow triggered: EMI reminder sent to 212 users', time: '1m ago' },
  { color: 'sv-red', text: 'Escalated account lockout to human agent', time: '3m ago' },
  { color: 'sv-blue', text: 'Knowledge base auto-updated with 3 new articles', time: '8m ago' },
  { color: 'sv-gold', text: 'CSAT feedback received: 5 stars from Meera T.', time: '12m ago' },
]

const TOOLTIP_STYLE = {
  backgroundColor: '#13182A', border: '1px solid #2A3250', borderRadius: 8, color: '#E8ECF8', fontSize: 12
}

export default function DashboardPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tickets Resolved', value: '2,841', change: '↑ 18%', icon: CheckCircle2, color: 'sv-teal', glow: 'bg-sv-teal/5' },
          { label: 'AI Auto-Handled', value: '94%', change: '↑ 6pts', icon: Zap, color: 'sv-violet', glow: 'bg-sv-violet/5' },
          { label: 'Avg Response Time', value: '1.4s', change: '↓ 94%', icon: Clock, color: 'sv-blue', glow: 'bg-sv-blue/5' },
          { label: 'CSAT Score', value: '4.8/5', change: '↑ 0.4', icon: Star, color: 'sv-gold', glow: 'bg-sv-gold/5' },
        ].map((s) => (
          <div key={s.label} className={clsx('stat-card', s.glow)}>
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs text-text-muted uppercase tracking-wider font-medium">{s.label}</p>
              <s.icon size={15} className={`text-${s.color} opacity-70`} />
            </div>
            <p className={`text-2xl font-bold font-mono text-${s.color}`}>{s.value}</p>
            <p className="text-xs text-text-muted mt-2 flex items-center gap-1">
              <TrendingUp size={11} className="text-sv-teal" />
              <span className="text-sv-teal">{s.change}</span> this week
            </p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Volume bar chart */}
        <div className="panel lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold">Ticket Volume — Last 7 Days</h3>
              <p className="text-xs text-text-muted mt-0.5">AI resolved vs escalated</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-text-muted">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-sv-teal inline-block" />Resolved</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-sv-violet inline-block" />Escalated</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={volumeData} barGap={4}>
              <XAxis dataKey="day" tick={{ fill: '#5C6A8A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#5C6A8A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="resolved" fill="#00C9A7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="escalated" fill="#7C6FFF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* AI Performance panel */}
        <div className="panel">
          <h3 className="text-sm font-semibold mb-4">AI Performance</h3>
          {[
            { label: 'Intent Accuracy', val: 97, color: '#00C9A7' },
            { label: 'Sentiment Match', val: 93, color: '#7C6FFF' },
            { label: 'RAG Relevance', val: 91, color: '#4A9EFF' },
            { label: 'Action Success', val: 88, color: '#F0B429' },
            { label: 'False Positive', val: 4, color: '#FF5A70' },
          ].map((m) => (
            <div key={m.label} className="flex items-center gap-2 mb-2.5">
              <span className="text-xs text-text-muted w-28 flex-shrink-0">{m.label}</span>
              <div className="flex-1 h-1.5 bg-ink-3 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${m.val}%`, background: m.color }} />
              </div>
              <span className="text-xs font-mono text-text-secondary w-8 text-right">{m.val}%</span>
            </div>
          ))}
          <div className="mt-4 bg-sv-violet/10 border border-sv-violet/20 rounded-lg p-3 text-xs text-text-muted leading-relaxed">
            <span className="text-sv-violet font-semibold">AI Insight: </span>
            Fraud spike detected Sat–Sun. Auto-blocked 142 suspicious sessions. Learning loop updated.
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent tickets */}
        <div className="panel">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Recent Tickets</h3>
            <button className="btn-ghost text-xs">View all <ArrowUpRight size={12} /></button>
          </div>
          <div className="space-y-2">
            {recentTickets.map((t) => (
              <div key={t.id} className="ticket-row">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{t.title}</p>
                  <p className="text-xs text-text-muted mt-0.5">{t.user} · {t.id}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={clsx('badge', `badge-${t.color === 'teal' ? 'teal' : t.color === 'red' ? 'red' : 'blue'}`)}>
                    {t.tag}
                  </span>
                  <p className="text-[10px] text-text-muted mt-1">{t.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live activity */}
        <div className="panel">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-semibold">Live Activity</h3>
            <span className="live-dot" />
          </div>
          <div className="space-y-0">
            {activity.map((a, i) => (
              <div key={i} className="flex gap-3 py-2.5 border-b border-border last:border-0">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-${a.color}`} />
                <div>
                  <p className="text-xs text-text-secondary leading-relaxed">{a.text}</p>
                  <p className="text-[10px] text-text-muted mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
