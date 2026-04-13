import axios from 'axios'
import { useAuthStore } from '@/store/authStore'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) useAuthStore.getState().logout()
    return Promise.reject(err)
  }
)

// ── Chat ──────────────────────────────────────────────
export const chatApi = {
  send: (payload: { message: string; sessionId: string; history: { role: string; content: string }[] }) =>
    api.post('/chat/message', payload),
  newSession: () => api.post('/chat/session'),
}

// ── Tickets ───────────────────────────────────────────
export const ticketsApi = {
  list: (params?: { status?: string; page?: number }) => api.get('/tickets', { params }),
  get: (id: string) => api.get(`/tickets/${id}`),
  update: (id: string, data: Record<string, unknown>) => api.patch(`/tickets/${id}`, data),
  assign: (id: string, agentId: string) => api.post(`/tickets/${id}/assign`, { agentId }),
}

// ── Analytics ─────────────────────────────────────────
export const analyticsApi = {
  overview: () => api.get('/analytics/overview'),
  trends: (period: string) => api.get('/analytics/trends', { params: { period } }),
  sentiment: () => api.get('/analytics/sentiment'),
}

// ── Knowledge Base ────────────────────────────────────
export const kbApi = {
  list: () => api.get('/knowledge'),
  create: (data: { title: string; content: string; category: string }) => api.post('/knowledge', data),
  update: (id: string, data: Record<string, unknown>) => api.patch(`/knowledge/${id}`, data),
  delete: (id: string) => api.delete(`/knowledge/${id}`),
}

// ── Workflows ─────────────────────────────────────────
export const workflowsApi = {
  list: () => api.get('/workflows'),
  toggle: (id: string, active: boolean) => api.patch(`/workflows/${id}`, { active }),
  trigger: (id: string) => api.post(`/workflows/${id}/trigger`),
}
