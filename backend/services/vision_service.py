"""Simulated Vision Analysis Service.

This does NOT call a real vision API.  It performs simple keyword
matching to simulate camera/image-based hazard detection.
"""

from __future__ import annotations

from models.incident import VisionResult


def analyze_vision(message: str) -> VisionResult:
    """Simulate vision-based detection from the incident message."""
    msg = message.lower()

    checks = [
        (["fire", "smoke", "flame", "burning", "blaze"], "fire", 0.88),
        (["flood", "water", "leak", "overflow"], "flood", 0.82),
        (["intruder", "suspicious", "weapon", "break-in"], "intruder", 0.78),
        (["collapse", "debris", "structural"], "structural_damage", 0.75),
        (["medical", "unconscious", "bleeding", "injury"], "medical_emergency", 0.80),
    ]

    for keywords, label, conf in checks:
        if any(kw in msg for kw in keywords):
            return VisionResult(detected=True, label=label, confidence=conf)

    return VisionResult(detected=False, label="none", confidence=0.0)
