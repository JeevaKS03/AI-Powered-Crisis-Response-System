"""
Crisis Response System – FastAPI Backend
=========================================
Entry point for the API server.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

from routes.incidents import router as incidents_router

app = FastAPI(
    title="Crisis Response System API",
    description="AI-powered incident classification and response coordination",
    version="1.0.0",
)

# ── CORS (allow the Next.js frontend) ────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register routers ────────────────────────────────────────────────────────
app.include_router(incidents_router)


@app.get("/")
async def root():
    return {
        "service": "Crisis Response System API",
        "version": "1.0.0",
        "status": "operational",
        "endpoints": {
            "POST /incident": "Create a new incident",
            "GET /incident": "List all incidents",
            "GET /incident/{id}": "Get incident by ID",
            "PATCH /incident/{id}/status": "Update incident status",
        },
    }


@app.get("/health")
async def health():
    return {"status": "ok"}
