"""Voice Guidance Service.

Generates context-aware text guidance messages based on the
incident type and severity.  No real TTS – just text output.
"""

from __future__ import annotations

from models.incident import AIClassification, VoiceGuidance

_GUIDANCE = {
    "fire": {
        "critical": "🚨 CRITICAL FIRE ALERT: Evacuate immediately! Use the nearest fire exit. Do NOT use elevators. Cover your nose and stay low. Help is on the way.",
        "high": "🔥 FIRE ALERT: Please evacuate calmly using the nearest exit. Avoid elevators. Emergency responders have been dispatched.",
        "medium": "⚠️ Fire warning: Please move away from the affected area. Staff have been alerted and are investigating.",
        "low": "ℹ️ Minor fire concern reported. Staff are checking the area. Stay alert for further instructions.",
    },
    "medical": {
        "critical": "🚨 CRITICAL MEDICAL EMERGENCY: Do not move the person. Keep the airway clear. Medical team dispatched immediately.",
        "high": "🏥 MEDICAL ALERT: Keep the patient calm and comfortable. Medical staff are on their way.",
        "medium": "⚠️ Medical assistance requested. A medic has been notified and will arrive shortly.",
        "low": "ℹ️ Minor medical concern noted. First aid kit available at the nearest station.",
    },
    "security": {
        "critical": "🚨 SECURITY THREAT: Lock doors and stay hidden. Security team deployed. Do NOT confront the threat.",
        "high": "🔒 SECURITY ALERT: Move to a safe area. Security personnel are responding. Avoid the reported zone.",
        "medium": "⚠️ Security concern reported. Staff are investigating. Please remain vigilant.",
        "low": "ℹ️ Minor security issue noted. Security team has been informed.",
    },
    "unknown": {
        "critical": "🚨 EMERGENCY: Stay calm and await instructions. Response team has been dispatched.",
        "high": "⚠️ Alert: An incident has been reported. Please stay in a safe area.",
        "medium": "ℹ️ An incident has been reported. Staff are investigating.",
        "low": "ℹ️ A concern has been noted. Staff will follow up shortly.",
    },
}


def generate_guidance(classification: AIClassification) -> VoiceGuidance:
    """Return a text-based guidance message."""
    inc_type = classification.type.lower()
    severity = classification.severity.lower()

    type_map = _GUIDANCE.get(inc_type, _GUIDANCE["unknown"])
    msg = type_map.get(severity, type_map.get("medium", "Stay calm. Help is on the way."))

    return VoiceGuidance(message=msg)
