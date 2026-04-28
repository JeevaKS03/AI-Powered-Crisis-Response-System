"""AI Decision Engine.

Takes the AI classification output and produces a staffing /
zone assignment decision.
"""

from __future__ import annotations

from models.incident import AIClassification, DecisionResult

# Mock staff pool
STAFF_POOL = {
    "fire": ["staff_fire_1", "staff_fire_2", "staff_fire_3"],
    "medical": ["staff_med_1", "staff_med_2"],
    "security": ["staff_sec_1", "staff_sec_2", "staff_sec_3"],
    "unknown": ["staff_general_1"],
}

ZONE_MAP = {
    "fire": "Zone A – Fire Assembly Point",
    "medical": "Zone B – Medical Bay",
    "security": "Zone C – Security Office",
    "unknown": "Zone D – General Area",
}


def make_decision(classification: AIClassification, message: str) -> DecisionResult:
    """Decide staff assignment, zone, and reasoning based on AI classification."""
    inc_type = classification.type.lower()

    # Number of staff scales with severity
    severity = classification.severity.lower()
    staff_count = {"low": 1, "medium": 1, "high": 2, "critical": 3}.get(severity, 1)

    available = STAFF_POOL.get(inc_type, STAFF_POOL["unknown"])
    assigned = available[:staff_count]

    zone = ZONE_MAP.get(inc_type, ZONE_MAP["unknown"])

    reason = (
        f"{severity.capitalize()} severity {inc_type} incident detected. "
        f"{classification.explanation} "
        f"Dispatching {len(assigned)} staff to {zone}."
    )

    return DecisionResult(
        assigned_staff=assigned,
        zone=zone,
        reason=reason,
    )
