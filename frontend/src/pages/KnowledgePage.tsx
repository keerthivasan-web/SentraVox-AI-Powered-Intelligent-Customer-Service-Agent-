import { useState } from 'react'
import { Plus, Search, Edit3, Trash2, RefreshCw, Bot, CheckCircle, Clock, ToggleLeft, ToggleRight, Play } from 'lucide-react'
import clsx from 'clsx'
import toast from 'react-hot-toast'

// ── KNOWLEDGE BASE ─────────────────────────────────────────────────────────
const KB_ARTICLES = [
  { id: 1, title: 'Refund Policy & Process', category: 'Payments', uses: 420, aiUpdated: true, updatedAt: '2h ago', accuracy: 98 },
  { id: 2, title: 'Account Security Guidelines', category: 'Security', uses: 310, aiUpdated: true, updatedAt: '4h ago', accuracy: 97 },
  { id: 3, title: 'Loan EMI Procedures', category: 'Loans', uses: 280, aiUpdated: false, updatedAt: '1d ago', accuracy: 94 },
  { id: 4, title: 'UPI Troubleshooting Guide', category: 'UPI', uses: 510, aiUpdated: true, updatedAt: '1h ago', accuracy: 99 },
  { id: 5, title: 'KYC Verification Steps', category: 'KYC', uses: 190, aiUpdated: false, updatedAt: '2d ago', accuracy: 91 },
  { id: 6, title: 'EMI Date Change Request', category: 'Loans', uses: 340, aiUpdated: true, updatedAt: '30m ago', accuracy: 96 },
  { id: 7, title: 'Credit Card Dispute Process', category: 'Payments', uses: 220, aiUpdated: true, updatedAt: '3h ago', accuracy: 95 },
  { id: 8, title: 'Digital Banking Onboarding', category: 'Account', uses: 180, aiUpdated: false, updatedAt: '3d ago', accuracy: 89 },
]

export function KnowledgePage() {
  const [search, setSearch] = useState('')
  const filtered = KB_ARTICLES.filter(a =>
    !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold">Self-Learning Knowledge Base</h2>
          <p className="text-xs text-text-muted mt-0.5">AI auto-updates articles from resolved tickets</p>
        </div>
        <button className="btn-primary text-xs py-2"><Plus size={13} /> Add Article</button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-2">
        {[
          { label: 'Total Articles', value: '1,284', color: 'text-sv-gold' },
          { label: 'AI Auto-Updated', value: '847', color: 'text-sv-violet' },
          { label: 'Avg Accuracy', value: '95.3%', color: 'text-sv-teal' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <p className="text-xs text-text-muted mb-1.5">{s.label}</p>
            <p className={clsx('text-xl font-bold font-mono', s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input className="input-field pl-8 text-xs" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn-secondary text-xs py-2 px-3"><RefreshCw size={12} /> Sync AI</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filtered.map(a => (
            <div key={a.id} className="card-hover p-4 flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-text-primary">{a.title}</p>
                  <p className="text-xs text-text-muted mt-0.5">{a.category} · {a.uses} uses · {a.updatedAt}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button className="btn-ghost p-1"><Edit3 size={12} /></button>
                  <button className="btn-ghost p-1 hover:text-sv-red"><Trash2 size={12} /></button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {a.aiUpdated
                  ? <span className="badge badge-violet text-[10px]"><Bot size={9} className="inline mr-1" />AI Updated</span>
                  : <span className="badge badge-gold text-[10px]">Manual</span>}
                <div className="flex-1 h-1 bg-ink-4 rounded-full overflow-hidden">
                  <div className="h-full bg-sv-teal rounded-full" style={{ width: `${a.accuracy}%` }} />
                </div>
                <span className="text-[10px] font-mono text-sv-teal">{a.accuracy}%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-sv-teal/10 border border-sv-teal/20 rounded-lg p-3 text-xs text-text-muted leading-relaxed">
          <span className="text-sv-teal font-semibold">Self-Learning Active: </span>
          AI has auto-updated 12 articles this week from resolved ticket patterns. Knowledge base accuracy improved by <strong className="text-sv-teal">+3.2%</strong>.
        </div>
      </div>
    </div>
  )
}

// ── WORKFLOWS ──────────────────────────────────────────────────────────────
const WORKFLOWS = [
  { id: 'wf1', name: 'Auto-Refund Processing', desc: 'Triggered when refund intent detected with order ID', runs: 84, avgTime: '1.2s', active: true, color: 'sv-teal' },
  { id: 'wf2', name: 'EMI Reminder Automation', desc: 'Scheduled daily 7 days before EMI due date', runs: 212, avgTime: '0.8s', active: true, color: 'sv-blue' },
  { id: 'wf3', name: 'Emotion-Aware Escalation', desc: 'Escalates to human agent when frustration detected', runs: 5, avgTime: '0.3s', active: true, color: 'sv-red' },
  { id: 'wf4', name: 'Knowledge Base Auto-Update', desc: 'Updates KB articles after every resolved ticket', runs: 142, avgTime: '2.1s', active: true, color: 'sv-violet' },
  { id: 'wf5', name: 'KYC Verification Trigger', desc: 'Initiates verification API when KYC docs uploaded', runs: 31, avgTime: '3.4s', active: false, color: 'sv-gold' },
  { id: 'wf6', name: 'CSAT Survey Dispatch', desc: 'Sends satisfaction survey 1h after ticket resolution', runs: 98, avgTime: '0.5s', active: true, color: 'sv-teal' },
]

export function WorkflowsPage() {
  const [workflows, setWorkflows] = useState(WORKFLOWS)

  const toggle = (id: string) => {
    setWorkflows(ws => ws.map(w => w.id === id ? { ...w, active: !w.active } : w))
    const wf = workflows.find(w => w.id === id)
    toast.success(`${wf?.name} ${wf?.active ? 'paused' : 'activated'}`)
  }

  const trigger = (name: string) => toast.success(`Manually triggered: ${name}`)

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold">Workflow Automation (n8n)</h2>
          <p className="text-xs text-text-muted mt-0.5">Action-oriented AI pipelines — real API execution</p>
        </div>
        <button className="btn-primary text-xs py-2"><Plus size={13} /> New Workflow</button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Active Flows', value: String(workflows.filter(w => w.active).length), color: 'text-sv-teal' },
          { label: 'Runs Today', value: String(workflows.reduce((s, w) => s + w.runs, 0)), color: 'text-sv-violet' },
          { label: 'Avg Execution', value: '1.4s', color: 'text-sv-gold' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <p className="text-xs text-text-muted mb-1.5">{s.label}</p>
            <p className={clsx('text-xl font-bold font-mono', s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="panel space-y-3">
        {workflows.map(wf => (
          <div key={wf.id} className="card-hover p-4">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl bg-${wf.color}/15 flex items-center justify-center flex-shrink-0`}>
                <CheckCircle size={16} className={`text-${wf.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{wf.name}</p>
                <p className="text-xs text-text-muted mt-0.5">{wf.desc}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-[10px] text-text-muted font-mono">{wf.runs} runs today</span>
                  <span className="text-[10px] text-text-muted font-mono">avg {wf.avgTime}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => trigger(wf.name)}
                  className="btn-ghost text-xs py-1 px-2 border border-border rounded-lg"
                >
                  <Play size={11} /> Run
                </button>
                <button
                  onClick={() => toggle(wf.id)}
                  className={clsx('transition-colors', wf.active ? 'text-sv-teal' : 'text-text-muted')}
                >
                  {wf.active ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── SETTINGS ───────────────────────────────────────────────────────────────
export function SettingsPage() {
  const [model, setModel] = useState('gpt-4o')
  const [threshold, setThreshold] = useState(85)
  const [languages, setLanguages] = useState('English, Hindi, Tamil, Telugu')
  const [escalation, setEscalation] = useState('frustrated')

  const save = () => toast.success('Settings saved successfully!')

  return (
    <div className="animate-fade-in space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* AI Config */}
        <div className="panel space-y-4">
          <h3 className="text-sm font-semibold border-b border-border pb-3">AI Configuration</h3>

          <div>
            <label className="text-xs text-text-muted mb-1.5 block font-medium">LLM Model</label>
            <select className="select-field" value={model} onChange={e => setModel(e.target.value)}>
              <option value="gpt-4o">GPT-4o (Recommended)</option>
              <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
              <option value="gemini-pro">Gemini 1.5 Pro</option>
              <option value="llama3">LLaMA 3 (Self-hosted)</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-text-muted mb-1.5 block font-medium">
              Confidence Threshold — <span className="text-sv-violet font-mono">{threshold}%</span>
            </label>
            <input
              type="range" min={50} max={99} step={1} value={threshold}
              onChange={e => setThreshold(Number(e.target.value))}
              className="w-full accent-sv-violet"
            />
            <div className="flex justify-between text-[10px] text-text-muted mt-1">
              <span>50% (Lenient)</span><span>99% (Strict)</span>
            </div>
          </div>

          <div>
            <label className="text-xs text-text-muted mb-1.5 block font-medium">Escalation Trigger Sentiment</label>
            <select className="select-field" value={escalation} onChange={e => setEscalation(e.target.value)}>
              <option value="frustrated">Angry / Frustrated</option>
              <option value="negative">Any Negative</option>
              <option value="highly_negative">Highly Negative Only</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-text-muted mb-1.5 block font-medium">Supported Languages</label>
            <input
              className="input-field"
              value={languages}
              onChange={e => setLanguages(e.target.value)}
              placeholder="English, Hindi, Tamil..."
            />
          </div>

          <div>
            <label className="text-xs text-text-muted mb-1.5 block font-medium">RAG Vector Store</label>
            <select className="select-field">
              <option>Supabase pgvector (Active)</option>
              <option>Pinecone</option>
              <option>Weaviate</option>
            </select>
          </div>

          <button onClick={save} className="btn-primary w-full text-sm py-2.5">Save Configuration</button>
        </div>

        {/* Integrations */}
        <div className="panel space-y-4">
          <h3 className="text-sm font-semibold border-b border-border pb-3">Integrations & Services</h3>
          {[
            { name: 'Supabase Database', desc: 'PostgreSQL + pgvector + Realtime', status: 'Connected', color: 'sv-teal', icon: '🔋' },
            { name: 'Firebase Auth', desc: 'User authentication & session mgmt', status: 'Connected', color: 'sv-teal', icon: '🔥' },
            { name: 'n8n Workflow Engine', desc: '6 active automation pipelines', status: 'Running', color: 'sv-teal', icon: '⚙️' },
            { name: 'OpenAI / LLM API', desc: 'GPT-4o for NLU and generation', status: 'Connected', color: 'sv-teal', icon: '🤖' },
            { name: 'WhatsApp Business API', desc: 'Omnichannel messaging support', status: 'Connected', color: 'sv-teal', icon: '💬' },
            { name: 'Socket.IO', desc: 'Real-time bidirectional events', status: 'Active', color: 'sv-blue', icon: '⚡' },
          ].map(s => (
            <div key={s.name} className="flex items-center gap-3 p-3 bg-ink-3 rounded-xl border border-border">
              <span className="text-xl">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-xs text-text-muted">{s.desc}</p>
              </div>
              <span className={clsx('badge text-[10px]', `badge-${s.color === 'sv-teal' ? 'teal' : 'blue'}`)}>
                {s.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Environment vars hint */}
      <div className="panel">
        <h3 className="text-sm font-semibold mb-3">Environment Variables (frontend/.env)</h3>
        <div className="bg-ink rounded-lg border border-border p-4 font-mono text-xs text-sv-teal space-y-1">
          <p><span className="text-text-muted"># Frontend</span></p>
          <p>VITE_API_URL=http://localhost:3001/api</p>
          <p>VITE_SUPABASE_URL=https://your-project.supabase.co</p>
          <p>VITE_SUPABASE_ANON_KEY=your-anon-key</p>
          <p className="mt-2"><span className="text-text-muted"># Backend (.env)</span></p>
          <p>OPENAI_API_KEY=sk-...</p>
          <p>SUPABASE_SERVICE_KEY=your-service-key</p>
          <p>FIREBASE_ADMIN_SDK=path/to/credentials.json</p>
          <p>PORT=3001</p>
          <p>JWT_SECRET=your-secret</p>
        </div>
      </div>
    </div>
  )
}

export default KnowledgePage;
