# SentraVox — Autonomous AI Customer Service Engine
### HackHustle 2.0 | Team SentraVox | AVS Engineering College | Fintech Domain

---

## 🚀 Overview

SentraVox is a next-generation **Autonomous AI Customer Support Engine** built for Fintech platforms. It doesn't just answer questions — it **understands intent, detects sentiment, executes real actions, and continuously learns** from every interaction.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + TypeScript + Vite + Tailwind CSS |
| **State** | Zustand + TanStack Query |
| **Backend** | Node.js + Express.js + Socket.IO |
| **AI Layer** | OpenAI GPT-4o / LLM + Intent Detection + RAG + Sentiment Analysis |
| **Database** | Supabase (PostgreSQL + pgvector for RAG) |
| **Auth** | Firebase Auth + Supabase Auth |
| **Automation** | n8n workflow engine |
| **Realtime** | Socket.IO + Supabase Realtime |

---

## 📂 Project Structure

```
sentravox/
├── frontend/                    # React + Vite + Tailwind
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx         # Auth with demo credentials
│   │   │   ├── DashboardPage.tsx     # Live metrics + charts
│   │   │   ├── ChatPage.tsx          # AI chat interface
│   │   │   ├── TicketsPage.tsx       # Ticket management
│   │   │   ├── AnalyticsPage.tsx     # Recharts analytics
│   │   │   ├── KnowledgePage.tsx     # Self-learning KB
│   │   │   ├── WorkflowsPage.tsx     # n8n automation
│   │   │   └── SettingsPage.tsx      # Config + integrations
│   │   ├── components/
│   │   │   └── shared/AppShell.tsx   # Sidebar layout
│   │   ├── store/
│   │   │   ├── authStore.ts          # Zustand auth
│   │   │   └── chatStore.ts          # Chat state + messages
│   │   ├── lib/
│   │   │   ├── api.ts                # Axios API client
│   │   │   └── supabase.ts           # Supabase client + realtime
│   │   └── styles/globals.css        # Tailwind + custom CSS
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── backend/                     # Node.js + Express
│   └── src/
│       ├── index.ts                  # Express app + Socket.IO
│       ├── routes/
│       │   ├── chat.ts               # POST /api/chat/message
│       │   ├── tickets.ts            # CRUD tickets
│       │   ├── analytics.ts          # Metrics endpoints
│       │   ├── knowledge.ts          # KB CRUD
│       │   ├── workflows.ts          # n8n triggers
│       │   └── auth.ts               # Login/logout
│       ├── services/
│       │   ├── aiService.ts          # LLM + Intent + Sentiment + RAG
│       │   └── socketService.ts      # Real-time events
│       └── middleware/
│           └── errorHandler.ts
│
└── docs/
    └── supabase-schema.sql           # Full DB schema + pgvector RAG
```

---

## ⚡ Quick Start

### 1. Clone and install
```bash
git clone https://github.com/your-team/sentravox
cd sentravox
npm run install:all
```

### 2. Configure environment
```bash
# Frontend
cp frontend/.env.example frontend/.env

# Backend
cp backend/.env.example backend/.env
```

Fill in your Supabase URL, anon key, and optionally OpenAI API key.  
**Without OpenAI key → runs in Mock AI mode (fully functional demo).**

### 3. Set up Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Run `docs/supabase-schema.sql` in the SQL editor
3. Enable Realtime on `messages`, `tickets`, `sessions` tables

### 4. Run development servers
```bash
npm run dev   # Starts frontend (5173) + backend (3001) concurrently
```

### 5. Open the app
Navigate to `http://localhost:5173`

**Demo login:** `admin@sentravox.ai` / `demo1234`

---

## 🤖 AI Architecture

```
User Message
     ↓
Intent Detection (NLP rules + LLM)
     ↓
Sentiment Analysis
     ↓
RAG Retrieval (pgvector similarity search on knowledge base)
     ↓
LLM Response Generation (GPT-4o with context + history)
     ↓
Action Execution (if needed: n8n webhook → API → DB update)
     ↓
Self-Learning Loop (resolved ticket → KB article update)
     ↓
Response + Socket.IO real-time event
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat/message` | Send message, get AI response |
| POST | `/api/chat/session` | Create new chat session |
| GET | `/api/tickets` | List tickets with filters |
| PATCH | `/api/tickets/:id` | Update ticket status |
| GET | `/api/analytics/overview` | KPI metrics |
| GET | `/api/analytics/trends` | Historical trends |
| GET | `/api/knowledge` | List KB articles |
| POST | `/api/knowledge` | Create article |
| GET | `/api/workflows` | List n8n workflows |
| POST | `/api/workflows/:id/trigger` | Manually trigger workflow |
| GET | `/api/health` | Service health check |

---

## 🎯 Key Features

- **Real-time AI chat** with NLP intent detection + LLM generation
- **Action-oriented** — processes refunds, unlocks accounts, tracks orders
- **RAG knowledge retrieval** via Supabase pgvector
- **Sentiment-aware escalation** — frustrated users auto-escalated
- **Self-learning loop** — KB auto-updated from resolved tickets
- **Omnichannel** — Web, Mobile, WhatsApp (via Socket.IO + API)
- **Live analytics** — Recharts dashboards with real-time updates
- **n8n workflow automation** — no-code action pipelines
- **Role-based access** — Admin, Agent, Viewer

---

## 🌱 UN SDGs Alignment
- **SDG 9** — AI-driven digital infrastructure for scalable support
- **SDG 10** — Reduces costs, enables accessible multilingual support
- **SDG 8** — 24/7 automated support enables economic productivity

---

## 👥 Team SentraVox
**HackHustle 2.0 | AVS Engineering College | Fintech Domain**

---

## 📄 License
MIT — Built for HackHustle 2.0
