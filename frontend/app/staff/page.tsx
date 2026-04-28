"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchIncidents, updateIncidentStatus } from "../api";
import { Incident, Status } from "../types";

export default function StaffPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [staffId] = useState("staff_" + Math.random().toString(36).slice(2, 5));
  const [filter, setFilter] = useState<"all" | Status>("all");

  const loadIncidents = useCallback(async () => {
    try {
      const data = await fetchIncidents();
      setIncidents(data);
    } catch {
      console.error("Failed to load incidents");
    } finally {
      setLoading(false);
    }
  }, []);

  // Poll every 5 seconds
  useEffect(() => {
    loadIncidents();
    const interval = setInterval(loadIncidents, 5000);
    return () => clearInterval(interval);
  }, [loadIncidents]);

  async function handleStatusUpdate(id: string, newStatus: Status) {
    setUpdating(id);
    try {
      const updated = await updateIncidentStatus(id, newStatus, staffId);
      setIncidents((prev) =>
        prev.map((inc) => (inc.id === updated.id ? updated : inc))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(null);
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

  function getSeverityClass(severity: string) {
    switch (severity.toLowerCase()) {
      case "critical": return "severity-critical";
      case "high": return "severity-high";
      case "medium": return "severity-medium";
      case "low": return "severity-low";
      default: return "severity-medium";
    }
  }

  function getStatusClass(status: string) {
    switch (status) {
      case "pending": return "status-pending";
      case "in-progress": return "status-in-progress";
      case "resolved": return "status-resolved";
      default: return "";
    }
  }

  const filtered = filter === "all" ? incidents : incidents.filter((i) => i.status === filter);
  const pendingCount = incidents.filter((i) => i.status === "pending").length;
  const inProgressCount = incidents.filter((i) => i.status === "in-progress").length;

  return (
    <div className="min-h-[calc(100vh-60px)] px-4 py-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Staff Panel</h1>
          <p className="text-sm text-slate-500">
            Logged in as{" "}
            <span className="text-blue-400 font-mono text-xs">{staffId}</span>
          </p>
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Live • Auto-refreshing
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-red-400">{pendingCount}</div>
          <div className="text-xs text-slate-500 mt-1">Pending</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-amber-400">{inProgressCount}</div>
          <div className="text-xs text-slate-500 mt-1">In Progress</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-green-400">
            {incidents.filter((i) => i.status === "resolved").length}
          </div>
          <div className="text-xs text-slate-500 mt-1">Resolved</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {(["all", "pending", "in-progress", "resolved"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
              filter === f
                ? "bg-white/10 text-white"
                : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
            }`}
          >
            {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            {f === "pending" && pendingCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px]">
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Incidents List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card p-6 shimmer h-32" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="text-4xl mb-3">📭</div>
          <p className="text-slate-500 text-sm">No incidents found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((incident, idx) => (
            <div
              key={incident.id}
              className="glass-card p-5 hover:border-white/15 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {/* Top row: type + severity + status */}
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="text-lg">{getTypeIcon(incident.ai_classification.type)}</span>
                    <span className="text-sm font-semibold text-white capitalize">
                      {incident.ai_classification.type}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${getSeverityClass(
                        incident.ai_classification.severity
                      )}`}
                    >
                      {incident.ai_classification.severity}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${getStatusClass(
                        incident.status
                      )}`}
                    >
                      {incident.status}
                    </span>
                  </div>

                  {/* Message */}
                  <p className="text-sm text-slate-400 mb-2 line-clamp-2">
                    {incident.message}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-[11px] text-slate-600">
                    <span>#{incident.id}</span>
                    <span>{new Date(incident.timestamp).toLocaleString()}</span>
                    <span>{incident.decision.zone}</span>
                    {incident.accepted_by && (
                      <span className="text-blue-400">
                        Accepted by {incident.accepted_by}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                  {incident.status === "pending" && (
                    <button
                      onClick={() => handleStatusUpdate(incident.id, "in-progress")}
                      disabled={updating === incident.id}
                      className="px-4 py-2 rounded-xl text-xs font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-all disabled:opacity-50 whitespace-nowrap"
                    >
                      {updating === incident.id ? "..." : "Accept"}
                    </button>
                  )}
                  {incident.status === "in-progress" && (
                    <button
                      onClick={() => handleStatusUpdate(incident.id, "resolved")}
                      disabled={updating === incident.id}
                      className="px-4 py-2 rounded-xl text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30 hover:bg-green-500/30 transition-all disabled:opacity-50 whitespace-nowrap"
                    >
                      {updating === incident.id ? "..." : "Resolve"}
                    </button>
                  )}
                  {incident.status === "resolved" && (
                    <span className="px-4 py-2 rounded-xl text-xs font-medium text-green-400/50">
                      ✓ Done
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
