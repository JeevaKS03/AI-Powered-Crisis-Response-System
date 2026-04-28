/** Shared TypeScript types matching the backend models. */

export interface AIClassification {
  type: string;
  severity: string;
  confidence: number;
  explanation: string;
}

export interface VisionResult {
  detected: boolean;
  label: string;
  confidence: number;
}

export interface DecisionResult {
  assigned_staff: string[];
  zone: string;
  reason: string;
}

export interface VoiceGuidance {
  message: string;
}

export type Status = "pending" | "in-progress" | "resolved";

export interface Incident {
  id: string;
  message: string;
  timestamp: string;
  ai_classification: AIClassification;
  vision_result: VisionResult;
  decision: DecisionResult;
  voice_guidance: VoiceGuidance;
  status: Status;
  accepted_by: string | null;
}
