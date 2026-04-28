"use client";

import { useState, useRef, useEffect } from "react";
import { createIncident } from "../api";
import { Incident } from "../types";

const QUICK_REPORTS = [
  { label: "🔥 Fire", message: "Fire emergency reported" },
  { label: "🏥 Medical", message: "Medical emergency, need immediate help" },
  { label: "🔒 Security", message: "Security threat detected" },
];

export default function GuestPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [incident, setIncident] = useState<Incident | null>(null);
  const [error, setError] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  async function handleSubmit(msg?: string) {
    const text = msg || message.trim();
    if (!text) return;

    setLoading(true);
    setError("");
    setIncident(null);

    try {
      const result = await createIncident(text);
      setIncident(result);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to report incident");
    } finally {
      setLoading(false);
    }
  }

  function getSeverityClass(severity: string) {
    switch (severity.toLowerCase()) {
      case "critical": return "severity-critical";
      case "high": return "severity-high";
      case "medium": return "severity-medium";
      case "low": return "severity-low";
      default: return "severity-medium";
    }
  }

  function getTypeIcon(type: string) {
    switch (type.toLowerCase()) {
      case "fire": return "🔥";
      case "medical": return "🏥";
      case "security": return "🔒";
      default: return "⚠️";
    }
  }

  return (
    <div className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-start px-4 py-12 relative">
      {/* Background orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-xl relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Emergency Report
          </h1>
          <p className="text-slate-500 text-sm">
            Describe the emergency or press the SOS button for immediate help
          </p>
        </div>

        {/* SOS Button */}
        <div className="flex justify-center mb-10">
          <button
            onClick={() => handleSubmit("EMERGENCY! Immediate assistance required!")}
            disabled={loading}
            className="relative w-32 h-32 rounded-full bg-gradient-to-br from-red-600 to-red-700 text-white font-bold text-xl shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 sos-pulse"
          >
            <span className="relative z-10">SOS</span>
          </button>
        </div>

        {/* Quick report buttons */}
        <div className="flex gap-2 mb-6 justify-center flex-wrap">
          {QUICK_REPORTS.map((qr) => (
            <button
              key={qr.label}
              onClick={() => handleSubmit(qr.message)}
              disabled={loading}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20 transition-all duration-200 disabled:opacity-50"
            >
              {qr.label}
            </button>
          ))}
        </div>

        {/* Text input form */}
        <div className="glass-card p-6 mb-6">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="Describe the emergency situation..."
            rows={3}
            className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 resize-none transition-all"
          />
          <button
            onClick={() => handleSubmit()}
            disabled={loading || !message.trim()}
            className="mt-4 w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing with AI...
              </span>
            ) : (
              "🚨 Send Report"
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="glass-card p-4 border-red-500/30 mb-6 animate-fade-in">
            <p className="text-red-400 text-sm flex items-center gap-2">
              <span>❌</span> {error}
            </p>
          </div>
        )}

        {/* Response Card */}
        {incident && (
          <div className="space-y-4 animate-fade-in">
            {/* Success Banner */}
            <div className="glass-card p-5 border-green-500/20 glow-blue">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-lg">
                  ✅
                </div>
                <div>
                  <h3 className="font-semibold text-white">Help is on the way</h3>
                  <p className="text-xs text-slate-400">
                    Incident #{incident.id} • Reported at{" "}
                    {new Date(incident.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>

            {/* AI Classification */}
            <div className="glass-card p-5">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                🧠 AI Classification
              </h4>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{getTypeIcon(incident.ai_classification.type)}</span>
                <div>
                  <span className="text-lg font-semibold text-white capitalize">
                    {incident.ai_classification.type}
                  </span>
                  <span
                    className={`ml-3 px-3 py-1 rounded-full text-xs font-semibold ${getSeverityClass(
                      incident.ai_classification.severity
                    )}`}
                  >
                    {incident.ai_classification.severity.toUpperCase()}
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {incident.ai_classification.explanation}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-1.5 flex-1 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                    style={{ width: `${incident.ai_classification.confidence * 100}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500">
                  {(incident.ai_classification.confidence * 100).toFixed(0)}% confidence
                </span>
              </div>
            </div>

            {/* Decision */}
            <div className="glass-card p-5">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                ⚡ Response Decision
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Assigned Staff</span>
                  <span className="text-white font-medium">
                    {incident.decision.assigned_staff.join(", ")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Response Zone</span>
                  <span className="text-white font-medium">{incident.decision.zone}</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                {incident.decision.reason}
              </p>
            </div>

            {/* Vision Result */}
            {incident.vision_result.detected && (
              <div className="glass-card p-5">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  👁️ Vision Analysis (Simulated)
                </h4>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-sm text-white capitalize">
                    {incident.vision_result.label} detected
                  </span>
                  <span className="text-xs text-slate-500">
                    ({(incident.vision_result.confidence * 100).toFixed(0)}% confidence)
                  </span>
                </div>
              </div>
            )}

            {/* Voice Guidance */}
            <div className="glass-card p-5">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                🔊 Safety Guidance
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {incident.voice_guidance.message}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
