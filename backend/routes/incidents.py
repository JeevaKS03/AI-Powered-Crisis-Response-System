"""Incident API routes."""

from __future__ import annotations

from typing import List
from fastapi import APIRouter, HTTPException

from models.incident import (
    Incident,
    IncidentCreate,
    StatusUpdate,
    Status,
)
from services.gemini_service import classify_incident
from services.decision_engine import make_decision
from services.vision_service import analyze_vision
from services.voice_service import generate_guidance

router = APIRouter(prefix="/incident", tags=["Incidents"])

# ── In-memory store ─────────────────────────────────────────────────────────
incidents: List[Incident] = []


@router.post("", response_model=Incident, status_code=201)
async def create_incident(payload: IncidentCreate):
    """
    Guest SOS endpoint.

    1. Classify with Gemini AI
    2. Run simulated vision analysis
    3. Make staffing / zone decision
    4. Generate voice guidance
    5. Store and return the full incident
    """
    # Step 1 – AI Classification
    classification = await classify_incident(payload.message)

    # Step 2 – Simulated Vision
    vision = analyze_vision(payload.message)

    # Step 3 – Decision Engine
    decision = make_decision(classification, payload.message)

    # Step 4 – Voice Guidance
    guidance = generate_guidance(classification)

    # Step 5 – Build incident record
    incident = Incident(
        message=payload.message,
        ai_classification=classification,
        vision_result=vision,
        decision=decision,
        voice_guidance=guidance,
    )

    incidents.append(incident)
    return incident


@router.get("", response_model=List[Incident])
async def list_incidents():
    """Return all incidents (newest first)."""
    return list(reversed(incidents))


@router.get("/{incident_id}", response_model=Incident)
async def get_incident(incident_id: str):
    """Return a single incident by ID."""
    for inc in incidents:
        if inc.id == incident_id:
            return inc
    raise HTTPException(status_code=404, detail="Incident not found")


@router.patch("/{incident_id}/status", response_model=Incident)
async def update_status(incident_id: str, payload: StatusUpdate):
    """
    Staff endpoint to update incident status.

    pending → in-progress → resolved
    """
    for inc in incidents:
        if inc.id == incident_id:
            # Validate transition
            valid = {
                Status.PENDING: [Status.IN_PROGRESS],
                Status.IN_PROGRESS: [Status.RESOLVED],
                Status.RESOLVED: [],
            }
            if payload.status not in valid.get(inc.status, []):
                raise HTTPException(
                    status_code=400,
                    detail=f"Cannot transition from {inc.status} to {payload.status}",
                )

            inc.status = payload.status
            if payload.staff_id:
                inc.accepted_by = payload.staff_id
            return inc

    raise HTTPException(status_code=404, detail="Incident not found")
