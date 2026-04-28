<div align="center">

# 🚨 CrisisAI

### AI-Powered Crisis Response System

An intelligent, full-stack emergency management platform that uses **Google Gemini AI** to classify incidents in real-time, automate staff dispatch, and coordinate crisis response across guest, staff, and admin roles.

[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-2.0_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)

---

**[Report Emergency](#-guest-interface)** · **[Staff Panel](#-staff-interface)** · **[Admin Dashboard](#-admin-dashboard)** · **[API Docs](#-api-reference)** · **[Get Started](#-quick-start)**

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Pages & Interfaces](#-pages--interfaces)
- [API Reference](#-api-reference)
- [AI Pipeline](#-ai-pipeline)
- [Testing Flow](#-testing-flow)
- [Configuration](#%EF%B8%8F-configuration)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**CrisisAI** is a working MVP that demonstrates how artificial intelligence can transform emergency response in hospitality and facility management. The system provides an end-to-end flow from incident reporting to resolution, powered by Google's Gemini AI for intelligent classification.

### The Problem

Traditional emergency response relies on manual assessment and communication, leading to delays in critical situations. Misclassification of incident severity can result in under- or over-allocation of resources.

### The Solution

CrisisAI automates the entire pipeline:

1. **Guest reports** an emergency via SOS button or text description
2. **Gemini AI classifies** the incident by type, severity, and confidence
3. **Decision Engine** assigns appropriate staff and response zones
4. **Staff receives** alerts and manages incident lifecycle
5. **Admins monitor** all activity through a real-time analytics dashboard

---

## ✨ Key Features

### 🧠 AI-Powered Classification
- **Google Gemini 2.0 Flash** integration for real-time incident analysis
- Classifies incidents into **fire**, **medical**, **security**, or **unknown**
- Assigns severity levels: **low**, **medium**, **high**, **critical**
- Provides confidence scores and natural-language explanations
- Built-in **keyword-based fallback** when no API key is configured

### ⚡ Smart Decision Engine
- Automatic staff assignment scaled by severity (1–3 responders)
- Specialized staff pools per incident type (fire crew, medics, security)
- Zone-based routing (Fire Assembly Point, Medical Bay, Security Office)
- AI-generated reasoning for every dispatch decision

### 👁️ Vision Analysis (Simulated)
- Mock computer vision service detecting hazards from text context
- Detects: fire, flood, intruder, structural damage, medical emergency
- Returns detection label and confidence score

### 🔊 Voice Guidance
- 16 unique safety messages covering all type × severity combinations
- Context-aware evacuation instructions and safety protocols
- Ready for TTS integration

### 📡 Real-Time Updates
- 5-second polling interval for live incident feeds
- Status transition validation (`pending` → `in-progress` → `resolved`)
- Staff identity tracking for accountability

### 🎨 Premium Dark UI
- Glassmorphism design with backdrop blur effects
- Animated SOS button with pulse rings
- Severity-coded color badges (red/yellow/green)
- Smooth entrance animations and micro-interactions
- Fully responsive across devices

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js)                         │
│                                                                     │
│   ┌──────────┐     ┌──────────────┐     ┌───────────────────┐      │
│   │  /guest   │     │   /staff      │     │   /admin           │      │
│   │  SOS Form │     │  Manage List  │     │  Analytics View    │      │
│   └─────┬────┘     └──────┬───────┘     └────────┬──────────┘      │
│         │                  │                       │                 │
└─────────┼──────────────────┼───────────────────────┼─────────────────┘
          │ POST /incident   │ GET /incident         │ GET /incident
          │                  │ PATCH /incident/status │
          ▼                  ▼                       ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        BACKEND (FastAPI)                            │
│                                                                     │
│   ┌────────────────────────────────────────────────────────┐       │
│   │                    Routes Layer                         │       │
│   │  POST /incident  │  GET /incident  │ PATCH /:id/status │       │
│   └────────┬─────────┴────────────────┴───────────────────┘       │
│            │                                                        │
│   ┌────────▼────────────────────────────────────────────────┐      │
│   │                  Services Layer                          │      │
│   │                                                          │      │
│   │  ┌──────────────┐  ┌────────────────┐  ┌────────────┐  │      │
│   │  │ Gemini AI     │  │ Decision       │  │ Vision     │  │      │
│   │  │ Classification│  │ Engine         │  │ (Simulated)│  │      │
│   │  └──────┬───────┘  └────────────────┘  └────────────┘  │      │
│   │         │           ┌────────────────┐                   │      │
│   │         │           │ Voice Guidance │                   │      │
│   │         │           └────────────────┘                   │      │
│   └─────────┼────────────────────────────────────────────────┘      │
│             │                                                        │
│   ┌─────────▼──────────────────────────────────────────────┐       │
│   │              In-Memory Data Store (List)                │       │
│   └─────────────────────────────────────────────────────────┘       │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
                    │
                    ▼
        ┌───────────────────┐
        │  Google Gemini API │
        │  (External, Free)  │
        └───────────────────┘
```

### Request Flow

```
Guest Report ──► Gemini AI ──► Classification ──► Decision Engine ──► Staff Assignment
                                    │                                       │
                              Vision Service                          Voice Guidance
                             (Simulated)                              (Text-based)
                                    │                                       │
                                    └───────────── Incident Record ─────────┘
                                                       │
                                              ┌────────┼────────┐
                                              ▼        ▼        ▼
                                           Guest    Staff    Admin
                                           (View)  (Manage) (Monitor)
```

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 16 (App Router) | Server/client rendering, routing |
| **Language** | TypeScript | Type-safe frontend code |
| **Styling** | Tailwind CSS 4 | Utility-first dark theme UI |
| **Backend** | FastAPI 0.115 | Async Python REST API |
| **AI Model** | Gemini 2.0 Flash | Incident classification |
| **HTTP Client** | httpx | Async Gemini API calls |
| **Validation** | Pydantic 2.9 | Request/response schemas |
| **Server** | Uvicorn | ASGI server with hot reload |
| **Realtime** | Polling (5s) | Live incident feed updates |

> **All tools are 100% free.** No Firebase, Vertex AI, or paid services required.

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version | Check |
|------|---------|-------|
| Python | 3.10+ | `python --version` |
| Node.js | 20+ | `node --version` |
| npm | 10+ | `npm --version` |
| pip | 24+ | `pip --version` |

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Solution\ Challange
```

### 2. Start the Backend

```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Start FastAPI server (with hot reload)
python -m uvicorn main:app --reload --port 8000
```

The API will be available at:
- **API Root:** http://localhost:8000
- **Swagger Docs:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

### 3. Start the Frontend

```bash
cd frontend

# Install Node dependencies
npm install

# Start Next.js dev server
npm run dev
```

The app will be available at:
- **Homepage:** http://localhost:3000
- **Guest SOS:** http://localhost:3000/guest
- **Staff Panel:** http://localhost:3000/staff
- **Admin Dashboard:** http://localhost:3000/admin

### 4. (Optional) Enable Gemini AI

By default, the system uses a **keyword-based fallback classifier**. To enable the full Gemini AI integration:

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/apikey)
2. Edit `backend/.env`:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```
3. Restart the backend server

> **Note:** The system is fully functional without a Gemini API key. The fallback classifier detects keywords like "fire", "medical", "security" and assigns appropriate classifications.

---

## 📁 Project Structure

```
Solution Challange/
│
├── README.md                          # This file
│
├── backend/                           # FastAPI Python Backend
│   ├── main.py                        # App entry point, CORS, router registration
│   ├── requirements.txt               # Python dependencies
│   ├── .env                           # Environment variables (Gemini API key)
│   │
│   ├── models/                        # Pydantic Data Models
│   │   ├── __init__.py
│   │   └── incident.py               # Incident, AIClassification, DecisionResult, etc.
│   │
│   ├── routes/                        # API Route Handlers
│   │   ├── __init__.py
│   │   └── incidents.py              # CRUD endpoints with AI pipeline
│   │
│   └── services/                      # Business Logic Services
│       ├── __init__.py
│       ├── gemini_service.py          # Gemini API integration + fallback
│       ├── decision_engine.py         # Staff assignment & zone routing
│       ├── vision_service.py          # Simulated computer vision
│       └── voice_service.py           # Context-aware safety guidance
│
└── frontend/                          # Next.js TypeScript Frontend
    ├── package.json                   # Node dependencies & scripts
    ├── tsconfig.json                  # TypeScript configuration
    ├── postcss.config.mjs             # PostCSS + Tailwind config
    ├── next.config.ts                 # Next.js configuration
    │
    └── app/                           # App Router Pages
        ├── layout.tsx                 # Root layout with Navbar
        ├── globals.css                # Design system (dark theme, glass, animations)
        ├── page.tsx                   # Landing page
        ├── types.ts                   # Shared TypeScript interfaces
        ├── api.ts                     # Backend API client functions
        │
        ├── components/
        │   └── Navbar.tsx             # Navigation bar with active state
        │
        ├── guest/
        │   └── page.tsx               # SOS button + emergency report form
        │
        ├── staff/
        │   └── page.tsx               # Incident list + accept/resolve actions
        │
        └── admin/
            └── page.tsx               # Dashboard with analytics + incident table
```

---

## 📄 Pages & Interfaces

### 🚨 Guest Interface (`/guest`)

The primary interface for reporting emergencies.

| Feature | Description |
|---------|-------------|
| **SOS Button** | Large pulsing red button for instant emergency reports |
| **Quick Reports** | Pre-filled buttons for Fire 🔥, Medical 🏥, Security 🔒 |
| **Text Input** | Free-form emergency description (3–1000 characters) |
| **AI Results** | Displays classification type, severity, confidence bar |
| **Response Card** | Shows assigned staff, zone, and decision reasoning |
| **Vision Panel** | Simulated detection result with label and confidence |
| **Safety Guidance** | Context-aware evacuation/safety instructions |

### 👷 Staff Interface (`/staff`)

Incident management panel for response personnel.

| Feature | Description |
|---------|-------------|
| **Live Feed** | Auto-refreshing incident list (5-second polling) |
| **Status Filters** | Tabs: All, Pending, In Progress, Resolved |
| **Stats Counters** | Real-time counts per status category |
| **Accept Action** | Transition incident from `pending` → `in-progress` |
| **Resolve Action** | Transition incident from `in-progress` → `resolved` |
| **Staff ID** | Auto-generated unique identifier per session |

### 📊 Admin Dashboard (`/admin`)

Comprehensive analytics and monitoring view.

| Feature | Description |
|---------|-------------|
| **Stats Grid** | Total, Pending, In Progress, Resolved, Avg Confidence |
| **Type Breakdown** | Visual bar chart of incident types with proportions |
| **Detail Inspector** | Click any incident to expand full AI analysis |
| **Incidents Table** | Sortable table with type, severity, status, staff, time |
| **Live Updates** | Auto-polling every 5 seconds |

---

## 🔌 API Reference

Base URL: `http://localhost:8000`

### `POST /incident`

Create a new incident with full AI processing pipeline.

**Request Body:**
```json
{
  "message": "Fire in first floor kitchen"
}
```

**Response (`201 Created`):**
```json
{
  "id": "a1b2c3d4",
  "message": "Fire in first floor kitchen",
  "timestamp": "2026-04-28T16:17:03.829715",
  "ai_classification": {
    "type": "fire",
    "severity": "high",
    "confidence": 0.85,
    "explanation": "Fire-related keywords detected in message."
  },
  "vision_result": {
    "detected": true,
    "label": "fire",
    "confidence": 0.88
  },
  "decision": {
    "assigned_staff": ["staff_fire_1", "staff_fire_2"],
    "zone": "Zone A – Fire Assembly Point",
    "reason": "High severity fire incident detected. Dispatching 2 staff."
  },
  "voice_guidance": {
    "message": "🔥 FIRE ALERT: Please evacuate calmly using the nearest exit."
  },
  "status": "pending",
  "accepted_by": null
}
```

### `GET /incident`

Retrieve all incidents, sorted newest first.

**Response (`200 OK`):** Array of incident objects.

### `GET /incident/{incident_id}`

Retrieve a specific incident by its ID.

**Response (`200 OK`):** Single incident object.

**Error (`404`):** `{ "detail": "Incident not found" }`

### `PATCH /incident/{incident_id}/status`

Update the status of an incident (used by staff).

**Request Body:**
```json
{
  "status": "in-progress",
  "staff_id": "staff_abc"
}
```

**Valid Transitions:**
| From | To |
|------|----|
| `pending` | `in-progress` |
| `in-progress` | `resolved` |

**Error (`400`):** `{ "detail": "Cannot transition from resolved to pending" }`

### `GET /health`

Health check endpoint.

**Response:** `{ "status": "ok" }`

---

## 🧠 AI Pipeline

Each incident passes through a **4-stage AI pipeline** on the backend:

### Stage 1: Gemini AI Classification

```python
# Prompt sent to Gemini 2.0 Flash
"""
You are an emergency incident classifier for a hotel/resort crisis response system.
Analyze the following emergency message and return a JSON object with:
- "type": one of "fire", "medical", "security", or "unknown"
- "severity": one of "low", "medium", "high", "critical"
- "confidence": a float between 0 and 1
- "explanation": a brief explanation of your classification
"""
```

**Output:**
```json
{
  "type": "fire",
  "severity": "high",
  "confidence": 0.92,
  "explanation": "Message indicates an active fire in a kitchen area with potential for rapid spread."
}
```

> If no API key is configured, the **fallback classifier** uses keyword matching across fire, medical, and security keyword lists.

### Stage 2: Simulated Vision Analysis

Keyword-based detection simulating camera feeds:

| Keywords | Detection Label | Confidence |
|----------|----------------|------------|
| fire, smoke, flame, burning | `fire` | 0.88 |
| flood, water, leak | `flood` | 0.82 |
| intruder, suspicious, weapon | `intruder` | 0.78 |
| collapse, debris, structural | `structural_damage` | 0.75 |
| medical, unconscious, bleeding | `medical_emergency` | 0.80 |

### Stage 3: Decision Engine

Maps AI classification → operational response:

| Severity | Staff Dispatched |
|----------|-----------------|
| Low | 1 responder |
| Medium | 1 responder |
| High | 2 responders |
| Critical | 3 responders |

**Staff Pools:**
| Type | Available Staff |
|------|----------------|
| Fire | `staff_fire_1`, `staff_fire_2`, `staff_fire_3` |
| Medical | `staff_med_1`, `staff_med_2` |
| Security | `staff_sec_1`, `staff_sec_2`, `staff_sec_3` |
| Unknown | `staff_general_1` |

**Zone Routing:**
| Type | Zone |
|------|------|
| Fire | Zone A – Fire Assembly Point |
| Medical | Zone B – Medical Bay |
| Security | Zone C – Security Office |
| Unknown | Zone D – General Area |

### Stage 4: Voice Guidance

16 pre-written safety messages mapped by `type × severity`:

| Severity | Fire Example |
|----------|-------------|
| Critical | 🚨 CRITICAL FIRE ALERT: Evacuate immediately! Use the nearest fire exit... |
| High | 🔥 FIRE ALERT: Please evacuate calmly using the nearest exit... |
| Medium | ⚠️ Fire warning: Please move away from the affected area... |
| Low | ℹ️ Minor fire concern reported. Staff are checking the area... |

---

## 🧪 Testing Flow

Follow this sequence to test the complete end-to-end flow:

```
Step 1 ─── Open /guest ──────────────────── Guest reports emergency
   │
Step 2 ─── Type: "Fire in the kitchen" ──── Submit via SOS or Send button
   │
Step 3 ─── AI classifies ───────────────── Gemini or fallback returns type/severity
   │
Step 4 ─── Pipeline runs ──────────────── Vision + Decision + Voice stages execute
   │
Step 5 ─── Incident stored ─────────────── Full record saved in memory
   │
Step 6 ─── Open /staff ─────────────────── Staff sees new pending incident
   │
Step 7 ─── Click "Accept" ──────────────── Status → in-progress, staff ID recorded
   │
Step 8 ─── Click "Resolve" ─────────────── Status → resolved
   │
Step 9 ─── Open /admin ─────────────────── Dashboard shows updated analytics
```

### Quick Test via cURL

```bash
# Create an incident
curl -X POST http://localhost:8000/incident \
  -H "Content-Type: application/json" \
  -d '{"message": "Fire in first floor kitchen"}'

# List all incidents
curl http://localhost:8000/incident

# Update status (replace <id> with actual incident ID)
curl -X PATCH http://localhost:8000/incident/<id>/status \
  -H "Content-Type: application/json" \
  -d '{"status": "in-progress", "staff_id": "staff_1"}'
```

### Quick Test via PowerShell

```powershell
# Create an incident
Invoke-WebRequest -Uri http://localhost:8000/incident `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"message": "Medical emergency in lobby"}' | Select -Expand Content

# List all incidents
Invoke-WebRequest -Uri http://localhost:8000/incident | Select -Expand Content
```

---

## ⚙️ Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `GEMINI_API_KEY` | No | `your_gemini_api_key_here` | Google Gemini API key. Falls back to keyword classifier if not set. |
| `NEXT_PUBLIC_API_URL` | No | `http://localhost:8000` | Backend API URL for frontend (set in frontend `.env.local`) |

### Backend Configuration

The backend `.env` file is located at `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend Configuration (Optional)

If running backend on a different host/port, create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://your-backend-host:8000
```

---

## 🗂 Data Models

### Incident Model

```typescript
interface Incident {
  id: string;                          // Auto-generated 8-char UUID
  message: string;                     // Original emergency description
  timestamp: string;                   // ISO 8601 UTC timestamp
  ai_classification: {
    type: "fire" | "medical" | "security" | "unknown";
    severity: "low" | "medium" | "high" | "critical";
    confidence: number;                // 0.0 – 1.0
    explanation: string;               // AI reasoning
  };
  vision_result: {
    detected: boolean;                 // Hazard detected?
    label: string;                     // Detection label
    confidence: number;                // 0.0 – 1.0
  };
  decision: {
    assigned_staff: string[];          // Staff IDs assigned
    zone: string;                      // Response zone
    reason: string;                    // Decision reasoning
  };
  voice_guidance: {
    message: string;                   // Safety instructions
  };
  status: "pending" | "in-progress" | "resolved";
  accepted_by: string | null;         // Staff ID who accepted
}
```

---

## 🎨 Design System

The UI uses a custom dark theme with glassmorphism, built on Tailwind CSS:

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#0a0e1a` | Page background |
| `--card` | `#111827` | Card surfaces |
| `--accent-red` | `#ef4444` | Fire / critical alerts |
| `--accent-orange` | `#f59e0b` | Warnings / medium severity |
| `--accent-green` | `#22c55e` | Resolved / low severity |
| `--accent-blue` | `#3b82f6` | Medical / info highlights |
| `--accent-purple` | `#8b5cf6` | AI confidence indicators |

### CSS Classes

| Class | Description |
|-------|-------------|
| `.glass-card` | Glassmorphism card with blur + border |
| `.sos-pulse` | Animated pulse rings for SOS button |
| `.severity-*` | Gradient badges: `critical`, `high`, `medium`, `low` |
| `.status-*` | Status badges: `pending`, `in-progress`, `resolved` |
| `.glow-*` | Box shadow glow: `red`, `blue`, `purple` |
| `.shimmer` | Loading skeleton animation |
| `.animate-fade-in` | Entrance animation with Y-translate |

---

## 🤝 Contributing

1. **Fork** the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a **Pull Request**

### Development Tips

- Backend auto-reloads on file changes (`--reload` flag)
- Frontend uses Turbopack for instant hot reload
- API docs are auto-generated at `/docs` (Swagger) and `/redoc`
- Incidents are stored in-memory — restarting the backend clears all data

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ for the Google Solution Challenge**

[Report Bug](../../issues) · [Request Feature](../../issues) · [API Docs](http://localhost:8000/docs)

</div>
