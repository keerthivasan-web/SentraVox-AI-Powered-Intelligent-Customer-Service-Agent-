import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import clsx from 'clsx'

const TOOLTIP_STYLE = {
  backgroundColor: '#13182A', border: '1px solid #2A3250',
  borderRadius: 8, color: '#E8ECF8', fontSize: 12, fontFamily: 'Outfit, sans-serif'
}

const trendData = [
  { month: 'Nov', total: 1200, aiResolved: 900, escalated: 120, costSaved: 42 },
  { month: 'Dec', total: 1450, aiResolved: 1180, escalated: 98, costSaved: 58 },
  { month: 'Jan', total: 1380, aiResolved: 1250, escalated: 80, costSaved: 62 },
  { month: 'Feb', total: 1620, aiResolved: 1520, escalated: 64, costSaved: 76 },
  { month: 'Mar', total: 1890, aiResolved: 1780, escalated: 52, costSaved: 89 },
  { month: 'Apr', total: 2100, aiResolved: 1974, escalated: 42, costSaved: 105 },
]

const sentimentData = [
  { name: 'Positive', value: 62, color: '#00C9A7' },
  { name: 'Neutral', value: 24, color: '#4A9EFF' },
  { name: 'Negative', value: 14, color: '#FF5A70' },
]

const channelData = [
  { name: 'Web App', value: 45, color: '#7C6FFF' },
  { name: 'Mobile', value: 38, color: '#00C9A7' },
  { name: 'WhatsApp', value: 17, color: '#F0B429' },
]

const categoryData = [
  { category: 'Payments', count: 720 },
  { category: 'Loans', count: 540 },
  { category: 'Accounts', count: 410 },
  { category: 'KYC', count: 280 },
  { category: 'Security', count: 190 },
  { category: 'UPI', count: 340 },
]

const systemHealth = [
  { name: 'AI Engine', status: 'Online', color: 'text-sv-teal', bg: 'bg-sv-teal' },
  { name: 'NLP Pipeline', status: 'Active', color: 'text-sv-teal', bg: 'bg-sv-teal' },
  { name: 'n8n Workflows', status: 'Running', color: 'text-sv-teal', bg: 'bg-sv-teal' },
  { name: 'Supabase DB', status: 'Connected', color: 'text-sv-teal', bg: 'bg-sv-teal' },
  { name: 'Learning Loop', status: 'Training', color: 'text-sv-blue', bg: 'bg-sv-blue' },
  { name: 'RAG Index', status: 'Syncing', color: 'text-sv-gold', bg: 'bg-sv-gold' },
]

export default function AnalyticsPage() {
  return (
    <div className="animate-fade-in space-y-4">
      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Resolution Rate', value: '94%', sub: '↑ 6% this month', color: 'text-sv-teal' },
          { label: 'Avg Handle Time', value: '1.4s', sub: 'AI-powered speed', color: 'text-sv-blue' },
          { label: 'Cost Saved', value: '₹4.2L', sub: 'vs human-only support', color: 'text-sv-gold' },
          { label: 'NPS Score', value: '72', sub: '↑ 14pts improvement', color: 'text-sv-violet' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <p className="text-xs text-text-muted uppercase tracking-wider mb-2">{s.label}</p>
            <p className={clsx('text-2xl font-bold font-mono', s.color)}>{s.value}</p>
            <p className="text-xs text-text-muted mt-1.5 flex items-center gap-1">
              <span className="text-sv-teal">↑</span> {s.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Trend chart */}
      <div className="panel">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold">Monthly Ticket Trends</h3>
            <p className="text-xs text-text-muted mt-0.5">Total, AI resolved and escalated over 6 months</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-sv-blue rounded" />Total</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-sv-teal rounded" />AI Resolved</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-sv-red rounded" />Escalated</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4A9EFF" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#4A9EFF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradTeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00C9A7" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#00C9A7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: '#5C6A8A', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#5C6A8A', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="total" stroke="#4A9EFF" strokeWidth={2} fill="url(#gradBlue)" dot={false} />
            <Area type="monotone" dataKey="aiResolved" stroke="#00C9A7" strokeWidth={2} fill="url(#gradTeal)" dot={false} />
            <Area type="monotone" dataKey="escalated" stroke="#FF5A70" strokeWidth={1.5} fill="none" dot={false} strokeDasharray="4 2" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Category bar */}
        <div className="panel">
          <h3 className="text-sm font-semibold mb-4">Top Issue Categories</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryData} layout="vertical" barSize={10}>
              <XAxis type="number" tick={{ fill: '#5C6A8A', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="category" tick={{ fill: '#A0ABCC', fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="count" fill="#7C6FFF" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sentiment donut */}
        <div className="panel flex flex-col">
          <h3 className="text-sm font-semibold mb-4">Customer Sentiment</h3>
          <div className="flex-1 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                  {sentimentData.map((entry, i) => <Cell key={i} fill={entry.color} stroke="transparent" />)}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2">
              {sentimentData.map((s) => (
                <div key={s.name} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2 h-2 rounded-sm" style={{ background: s.color }} />
                  <span className="text-text-muted">{s.name} {s.value}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 bg-sv-violet/10 border border-sv-violet/20 rounded-lg p-3 text-xs text-text-muted leading-relaxed">
            <span className="text-sv-violet font-semibold">AI Insight: </span>
            Negative spikes Mon mornings — EMI-related. Proactive reminders recommended.
          </div>
        </div>

        {/* System health */}
        <div className="panel">
          <h3 className="text-sm font-semibold mb-4">System Health</h3>
          <div className="space-y-3">
            {systemHealth.map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={clsx('w-1.5 h-1.5 rounded-full', s.bg, 'animate-pulse-slow')} />
                  <span className="text-xs text-text-muted">{s.name}</span>
                </div>
                <span className={clsx('text-xs font-semibold', s.color)}>{s.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border space-y-2">
            {[
              { label: 'API Latency', value: '42ms', color: 'text-sv-teal' },
              { label: 'Uptime', value: '99.98%', color: 'text-sv-teal' },
              { label: 'Active Sessions', value: '247', color: 'text-sv-blue' },
              { label: 'KB Articles', value: '1,284', color: 'text-sv-gold' },
            ].map((r) => (
              <div key={r.label} className="flex justify-between text-xs">
                <span className="text-text-muted">{r.label}</span>
                <span className={clsx('font-mono font-semibold', r.color)}>{r.value}</span>
              </div>
            ))}
          </div>

          {/* Channel donut */}
          <h3 className="text-sm font-semibold mt-5 mb-3">Channel Split</h3>
          <div className="flex items-center gap-3">
            <ResponsiveContainer width={80} height={80}>
              <PieChart>
                <Pie data={channelData} cx="50%" cy="50%" innerRadius={22} outerRadius={38} paddingAngle={2} dataKey="value">
                  {channelData.map((entry, i) => <Cell key={i} fill={entry.color} stroke="transparent" />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5">
              {channelData.map((c) => (
                <div key={c.name} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: c.color }} />
                  <span className="text-text-muted">{c.name}</span>
                  <span className="font-mono text-text-secondary ml-auto pl-2">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
