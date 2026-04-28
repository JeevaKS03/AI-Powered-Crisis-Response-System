"""Pydantic models for incident data."""

from __future__ import annotations

from enum import Enum
from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, Field
import uuid


# ── Enums ────────────────────────────────────────────────────────────────────

class IncidentType(str, Enum):
    FIRE = "fire"
    MEDICAL = "medical"
    SECURITY = "security"
    UNKNOWN = "unknown"


class Severity(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class Status(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in-progress"
    RESOLVED = "resolved"


# ── Request / Response Schemas ───────────────────────────────────────────────

class IncidentCreate(BaseModel):
    """Payload sent by the Guest SOS form."""
    message: str = Field(..., min_length=3, max_length=1000)


class AIClassification(BaseModel):
    """Structured output expected from Gemini."""
    type: str = "unknown"
    severity: str = "medium"
    confidence: float = 0.0
    explanation: str = ""


class VisionResult(BaseModel):
    """Simulated vision analysis result."""
    detected: bool = False
    label: str = ""
    confidence: float = 0.0


class DecisionResult(BaseModel):
    """Output of the AI Decision Engine."""
    assigned_staff: List[str] = []
    zone: str = ""
    reason: str = ""


class VoiceGuidance(BaseModel):
    """Text-based voice guidance."""
    message: str = ""


class Incident(BaseModel):
    """Full incident record stored in memory."""
    id: str = Field(default_factory=lambda: str(uuid.uuid4())[:8])
    message: str
    timestamp: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    ai_classification: AIClassification = AIClassification()
    vision_result: VisionResult = VisionResult()
    decision: DecisionResult = DecisionResult()
    voice_guidance: VoiceGuidance = VoiceGuidance()
    status: Status = Status.PENDING
    accepted_by: Optional[str] = None


class StatusUpdate(BaseModel):
    """Payload for staff status updates."""
    status: Status
    staff_id: Optional[str] = None
