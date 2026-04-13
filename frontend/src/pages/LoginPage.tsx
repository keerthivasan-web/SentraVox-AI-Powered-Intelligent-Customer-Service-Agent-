import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@sentravox.ai')
  const [password, setPassword] = useState('demo1234')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    if (email && password) {
      login(
        { id: '1', name: 'Admin User', email, role: 'admin' },
        'demo-token-sentravox-2024'
      )
      toast.success('Welcome back to SentraVox!')
      navigate('/')
    } else {
      toast.error('Please fill in all fields')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#7C6FFF 1px, transparent 1px), linear-gradient(90deg, #7C6FFF 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sv-violet/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sv-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-sv-gold rounded-2xl flex items-center justify-center font-bold text-xl text-ink mb-4 shadow-lg">
            SV
          </div>
          <h1 className="text-2xl font-bold text-text-primary">SentraVox</h1>
          <p className="text-text-muted text-sm mt-1">Autonomous AI Customer Service Engine</p>
        </div>

        {/* Card */}
        <div className="card p-8">
          <h2 className="text-lg font-semibold mb-1">Sign in to your workspace</h2>
          <p className="text-text-muted text-sm mb-6">Use the demo credentials below</p>

          {/* Demo hint */}
          <div className="bg-sv-violet/10 border border-sv-violet/20 rounded-lg p-3 mb-6 text-xs text-sv-violet">
            <strong>Demo:</strong> admin@sentravox.ai / demo1234
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-text-muted mb-1.5 block">Email address</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-9"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-text-muted mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-9 pr-9"
                  placeholder="••••••••"
                  required
                />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary">
                  {show ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-2 py-3 text-sm font-semibold">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-ink border-t-transparent rounded-full animate-spin" />
                  Authenticating...
                </span>
              ) : (
                <>Sign In <ArrowRight size={15} /></>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-text-muted mt-6">
          HackHustle 2.0 · Team SentraVox · AVS Engineering College
        </p>
      </div>
    </div>
  )
}
