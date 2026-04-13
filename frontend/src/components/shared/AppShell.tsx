import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutDashboard, MessageSquare, Ticket, BarChart3,
  BookOpen, Workflow, Settings, ChevronLeft, ChevronRight,
  Bell, User, LogOut, Zap
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import clsx from 'clsx'

const NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/', exact: true },
  { label: 'AI Chat', icon: MessageSquare, to: '/chat', badge: '12' },
  { label: 'Tickets', icon: Ticket, to: '/tickets', badge: '5' },
  { label: 'Analytics', icon: BarChart3, to: '/analytics' },
]

const NAV2 = [
  { label: 'Knowledge Base', icon: BookOpen, to: '/knowledge' },
  { label: 'Workflows', icon: Workflow, to: '/workflows' },
  { label: 'Settings', icon: Settings, to: '/settings' },
]

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuthStore()
  const location = useLocation()

  return (
    <div className="flex h-screen overflow-hidden bg-ink">
      {/* ── Sidebar ─────────────────────────────────── */}
      <aside
        className={clsx(
          'flex flex-col bg-ink-2 border-r border-border transition-all duration-300 ease-in-out flex-shrink-0',
          collapsed ? 'w-16' : 'w-56'
        )}
      >
        {/* Logo */}
        <div className={clsx('flex items-center border-b border-border', collapsed ? 'justify-center p-4' : 'gap-2.5 p-5')}>
          <div className="w-9 h-9 bg-sv-gold rounded-xl flex items-center justify-center font-bold text-sm text-ink flex-shrink-0">
            SV
          </div>
          {!collapsed && (
            <div>
              <div className="text-sm font-bold text-text-primary leading-tight">SentraVox</div>
              <div className="text-[10px] text-text-muted mt-0.5">ACSE Platform</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 overflow-y-auto">
          {!collapsed && <p className="section-title px-4 mb-1">Main</p>}
          {NAV.map((item) => {
            const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to)
            return (
              <NavLink key={item.to} to={item.to}>
                <div
                  className={clsx(
                    'flex items-center gap-2.5 px-3 py-2 mx-2 my-0.5 rounded-lg text-sm font-medium transition-all duration-150',
                    collapsed && 'justify-center',
                    active
                      ? 'bg-sv-gold/10 text-sv-gold border border-sv-gold/20'
                      : 'text-text-secondary hover:bg-ink-3 hover:text-text-primary'
                  )}
                >
                  <item.icon size={16} className="flex-shrink-0" />
                  {!collapsed && <span className="flex-1">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className="bg-sv-red text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold font-mono">
                      {item.badge}
                    </span>
                  )}
                </div>
              </NavLink>
            )
          })}

          <div className={clsx('border-t border-border mt-3 pt-3', !collapsed && 'mx-2')}>
            {!collapsed && <p className="section-title px-2 mb-1">System</p>}
            {NAV2.map((item) => {
              const active = location.pathname.startsWith(item.to)
              return (
                <NavLink key={item.to} to={item.to}>
                  <div
                    className={clsx(
                      'flex items-center gap-2.5 px-3 py-2 mx-0 my-0.5 rounded-lg text-sm font-medium transition-all duration-150',
                      collapsed && 'justify-center',
                      active
                        ? 'bg-sv-gold/10 text-sv-gold border border-sv-gold/20'
                        : 'text-text-secondary hover:bg-ink-3 hover:text-text-primary'
                    )}
                  >
                    <item.icon size={16} className="flex-shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </div>
                </NavLink>
              )
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-border p-3">
          {!collapsed ? (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-sv-violet flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                {user?.name?.slice(0, 2).toUpperCase() ?? 'AD'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate">{user?.name ?? 'Admin'}</p>
                <p className="text-[10px] text-text-muted">{user?.role ?? 'admin'}</p>
              </div>
              <button onClick={logout} className="text-text-muted hover:text-sv-red transition-colors" title="Logout">
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button onClick={logout} className="w-full flex justify-center text-text-muted hover:text-sv-red transition-colors p-1">
              <LogOut size={16} />
            </button>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute bottom-20 -right-3 w-6 h-6 bg-ink-3 border border-border rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-ink-4 transition-all z-10"
          style={{ position: 'relative', margin: '0 auto 8px' }}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* ── Main ─────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Topbar */}
        <header className="bg-ink-2 border-b border-border px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="text-base font-bold text-text-primary capitalize">
              {location.pathname === '/' ? 'Dashboard' : location.pathname.slice(1).replace(/-/g, ' ')}
            </h1>
            <p className="text-xs text-text-muted mt-0.5">SentraVox Autonomous AI Engine</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-sv-teal/10 border border-sv-teal/25 text-sv-teal text-xs px-3 py-1.5 rounded-full font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-sv-teal animate-pulse-slow" />
              AI Engine Live
            </div>
            <button className="relative w-8 h-8 bg-ink-3 border border-border rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-ink-4 transition-all">
              <Bell size={15} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-sv-red rounded-full" />
            </button>
            <div className="w-8 h-8 bg-sv-violet rounded-lg flex items-center justify-center text-white text-xs font-bold">
              {user?.name?.slice(0, 2).toUpperCase() ?? 'AD'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-ink p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
