"""Gemini AI Classification Service.

Sends the user's emergency message to Google Gemini and parses the
structured JSON response into an AIClassification object.
"""

from __future__ import annotations

import json
import os
import re
import httpx
from models.incident import AIClassification

GEMINI_MODEL = "gemini-2.5-flash"


def _build_prompt(message: str) -> str:
    return f"""You are an emergency incident classifier for a hotel/resort crisis response system.
Analyze the following emergency message and return a JSON object with these fields:
- "type": one of "fire", "medical", "security", or "unknown"
- "severity": one of "low", "medium", "high", "critical"
- "confidence": a float between 0 and 1
- "explanation": a brief explanation of your classification

Emergency message: "{message}"

Return ONLY valid JSON, no markdown, no extra text."""


async def classify_incident(message: str) -> AIClassification:
    """Call Gemini API to classify the incident message."""
    api_key = os.getenv("GEMINI_API_KEY", "")

    if not api_key or api_key == "your_gemini_api_key_here":
        # Fallback: keyword-based classification when no API key
        return _fallback_classify(message)

    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{GEMINI_MODEL}:generateContent?key={api_key}"
    )

    payload = {
        "contents": [{"parts": [{"text": _build_prompt(message)}]}],
        "generationConfig": {
            "temperature": 0.2,
            "maxOutputTokens": 300,
        },
    }

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.post(url, json=payload)
            resp.raise_for_status()
            data = resp.json()

        # Extract text from Gemini response
        text = data["candidates"][0]["content"]["parts"][0]["text"]

        # Strip markdown code fences if present
        text = re.sub(r"```json\s*", "", text)
        text = re.sub(r"```\s*", "", text)
        text = text.strip()

        parsed = json.loads(text)
        return AIClassification(**parsed)

    except Exception as exc:
        print(f"[Gemini] Error: {exc}")
        return _fallback_classify(message)


def _fallback_classify(message: str) -> AIClassification:
    """Simple keyword-based fallback classification."""
    msg = message.lower()

    if any(w in msg for w in ["fire", "smoke", "flame", "burning", "blaze"]):
        return AIClassification(
            type="fire",
            severity="high",
            confidence=0.85,
            explanation="Fire-related keywords detected in message (fallback classifier).",
        )
    elif any(w in msg for w in ["medical", "hurt", "injury", "pain", "bleeding", "heart", "ambulance", "faint", "unconscious"]):
        return AIClassification(
            type="medical",
            severity="high",
            confidence=0.80,
            explanation="Medical emergency keywords detected (fallback classifier).",
        )
    elif any(w in msg for w in ["security", "theft", "intruder", "attack", "weapon", "suspicious", "break-in", "robbery"]):
        return AIClassification(
            type="security",
            severity="medium",
            confidence=0.75,
            explanation="Security-related keywords detected (fallback classifier).",
        )
    else:
        return AIClassification(
            type="unknown",
            severity="medium",
            confidence=0.5,
            explanation="Could not confidently classify the incident (fallback classifier).",
        )
