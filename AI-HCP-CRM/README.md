# AI First CRM – HCP Interaction Module

> An enterprise-grade AI-powered CRM system for Medical Representatives to manage interactions with Healthcare Professionals using **LangGraph + Groq LLM**.

![Tech Stack](https://img.shields.io/badge/React-19-blue?logo=react) ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green?logo=fastapi) ![LangGraph](https://img.shields.io/badge/LangGraph-Latest-purple) ![Groq](https://img.shields.io/badge/Groq-gemma2--9b--it-orange)

---

## 📋 Overview

This module allows Medical Representatives to:
- Log HCP (Healthcare Professional) interactions via a **structured form**
- Use **AI Chat** to describe visits in natural language — the AI extracts doctor, hospital, products, dates automatically
- View interaction history, manage HCP profiles, and get AI-powered follow-up recommendations

---

## 🧠 AI Flow

```
User Input (Natural Language)
        ↓
LangGraph Agent (START)
        ↓
 [understand_intent node] → parse message + system context
        ↓
   [choose_tool node] → LLM selects appropriate tool
        ↓
   [execute_tool node] → runs one of 5 CRM tools:
      ┌─────────────────────────────────────────────┐
      │  1. log_interaction   → extract + save      │
      │  2. edit_interaction  → modify existing     │
      │  3. search_hcp        → find doctors        │
      │  4. generate_summary  → professional notes  │
      │  5. followup_suggest  → next visit plan     │
      └─────────────────────────────────────────────┘
        ↓
 [generate_response node] → synthesize final response
        ↓
      END → structured response with extracted entities
```

---

## 🏗️ Architecture

```
AI-HCP-CRM/
├── frontend/          # React 19 + Vite + Tailwind + Redux
└── backend/           # FastAPI + LangGraph + PostgreSQL
```

### Frontend Architecture
```
src/
├── components/
│   ├── layout/        # Sidebar, Header, MainLayout
│   ├── chat/          # ChatPanel, ChatMessage, EntityCard, TypingIndicator
│   ├── forms/         # InteractionForm (with AI auto-fill), HCPForm
│   ├── common/        # InteractionCard, HCPCard
│   └── ui/            # StatCard, Badge, Avatar, EmptyState, ConfirmDialog
├── pages/
│   ├── Dashboard/     # Metrics, recent activity, sentiment chart
│   ├── HCP/           # HCP grid with search and CRUD
│   ├── Interaction/   # Split-layout log form + AI chat (MAIN SCREEN)
│   ├── History/       # Filterable interaction history
│   └── Settings/      # AI config, profile, notifications
├── redux/
│   ├── store.js
│   └── features/
│       ├── interactionSlice.js
│       ├── chatSlice.js
│       ├── hcpSlice.js
│       └── dashboardSlice.js
├── services/          # api.js, interactionApi.js, chatApi.js, hcpApi.js
└── hooks/             # useInteraction.js, useChat.js
```

### Backend Architecture
```
app/
├── main.py            # FastAPI app with lifespan and middleware
├── core/
│   ├── config.py      # Pydantic settings (env vars)
│   └── database.py    # SQLAlchemy engine + session
├── models/            # SQLAlchemy ORM models (HCP, Interaction)
├── schemas/           # Pydantic request/response schemas
├── routers/           # FastAPI route handlers (chat, interaction, hcp)
├── services/          # Business logic layer
├── repository/        # Database query layer (Repository Pattern)
├── langgraph/
│   ├── graph.py       # Compiled StateGraph agent
│   ├── nodes.py       # 4 agent nodes
│   └── edges.py       # Conditional routing edges
├── tools/             # 5 LangChain tools
├── prompts/           # System + extraction prompts
└── utils/             # Seed data, helpers
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** 22 LTS + npm 10+
- **Python** 3.12
- **PostgreSQL** 16
- **Groq API Key** (free at [console.groq.com](https://console.groq.com))

---

### 1. Clone / Navigate to Project

```bash
cd AI-HCP-CRM
```

---

### 2. PostgreSQL Setup

```sql
-- Connect to PostgreSQL and create database
CREATE DATABASE hcp_crm;
CREATE USER crm_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE hcp_crm TO crm_user;
```

---

### 3. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate
# Activate (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
copy .env.example .env
# Edit .env with your values
```

#### Backend `.env`
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/hcp_crm
GROQ_API_KEY=gsk_your_groq_key_here
MODEL_NAME=gemma2-9b-it
SECRET_KEY=your-secret-key
DEBUG=True
```

```bash
# Run the backend
uvicorn app.main:app --reload --port 8000
```

The API will auto-create tables and seed demo data on first run.

**API Docs**: http://localhost:8000/docs

---

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Setup environment
copy .env.example .env
# .env content:
# VITE_API_URL=http://localhost:8000
```

```bash
# Start development server
npm run dev
```

**Frontend**: http://localhost:5173

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/chat` | AI Chat – natural language CRM |
| `GET` | `/chat/health` | AI service health check |
| `GET` | `/interactions` | List all interactions |
| `POST` | `/interaction` | Create new interaction |
| `GET` | `/interaction/{id}` | Get single interaction |
| `PUT` | `/interaction/{id}` | Update interaction |
| `DELETE` | `/interaction/{id}` | Delete interaction |
| `GET` | `/interaction/stats` | Dashboard statistics |
| `GET` | `/hcp` | List all HCPs (with search) |
| `POST` | `/hcp` | Create new HCP |
| `GET` | `/hcp/{id}` | Get single HCP |
| `PUT` | `/hcp/{id}` | Update HCP |
| `DELETE` | `/hcp/{id}` | Delete HCP |

---

## 💬 AI Chat Examples

The AI agent understands natural language:

```
"I met Dr. Rajesh Sharma at Apollo Hospital today. We discussed 
 CardioPlus and he requested additional clinical trial data. 
 Schedule another visit after 10 days."
```

**Extracted automatically:**
- Doctor: Dr. Rajesh Sharma
- Hospital: Apollo Hospital  
- Products: CardioPlus
- Meeting Date: Today's date
- Follow-up: +10 days
- Sentiment: Positive

```
"Search for cardiologists at Fortis Hospital in Mumbai"
"Generate a follow-up plan for Dr. Priya Nair"
"What did I discuss with Dr. Arjun Mehta last time?"
```

---

## 🗄️ Database Schema

```sql
CREATE TABLE hcp (
    id SERIAL PRIMARY KEY,
    doctor_name VARCHAR(255) NOT NULL,
    specialization VARCHAR(255),
    hospital VARCHAR(255),
    city VARCHAR(100),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE interaction (
    id SERIAL PRIMARY KEY,
    hcp_id INTEGER REFERENCES hcp(id) ON DELETE CASCADE,
    meeting_type VARCHAR(100),
    meeting_date DATE,
    notes TEXT,
    summary TEXT,
    products_discussed VARCHAR(500),
    follow_up_date DATE,
    sentiment VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 🎨 UI Features

- **Split Layout** on Log Interaction page: Form (left) + AI Chat (right)
- **AI Entity Card** — shows extracted data with one-click form auto-fill
- **Sentiment Badges** — color-coded doctor response indicators
- **Dashboard** — stats grid, sentiment chart, recent activity
- **Smooth Animations** via Framer Motion
- **Inter Font** — professional enterprise typography
- **Responsive** — desktop-first design

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS |
| State | Redux Toolkit |
| Forms | React Hook Form + Zod |
| Animation | Framer Motion |
| HTTP | Axios |
| Backend | FastAPI, Python 3.12 |
| ORM | SQLAlchemy 2.0 |
| Migrations | Alembic |
| AI Agent | LangGraph |
| LLM | Groq (gemma2-9b-it) |
| Database | PostgreSQL 16 |

---

## 📁 Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `GROQ_API_KEY` | Groq API key from console.groq.com |
| `MODEL_NAME` | LLM model name (default: gemma2-9b-it) |
| `SECRET_KEY` | App secret key |
| `DEBUG` | Enable debug mode |

### Frontend (`frontend/.env`)
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL |

---

## 🔧 Run Commands

```bash
# Backend
cd backend && uvicorn app.main:app --reload --port 8000

# Frontend  
cd frontend && npm run dev

# Alembic migrations
cd backend && alembic revision --autogenerate -m "initial"
cd backend && alembic upgrade head
```

---

*Built with ❤️ using LangGraph + Groq + FastAPI + React 19*
