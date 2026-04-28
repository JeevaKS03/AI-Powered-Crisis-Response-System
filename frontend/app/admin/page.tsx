"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchIncidents } from "../api";
import { Incident } from "../types";

export default function AdminPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);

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

  useEffect(() => {
    loadIncidents();
    const interval = setInterval(loadIncidents, 5000);
    return () => clearInterval(interval);
  }, [loadIncidents]);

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

  // Stats
  const total = incidents.length;
  const pending = incidents.filter((i) => i.status === "pending").length;
  const inProgress = incidents.filter((i) => i.status === "in-progress").length;
  const resolved = incidents.filter((i) => i.status === "resolved").length;

  const typeBreakdown = incidents.reduce(
    (acc, i) => {
      const t = i.ai_classification.type.toLowerCase();
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const avgConfidence =
    incidents.length > 0
      ? incidents.reduce((sum, i) => sum + i.ai_classification.confidence, 0) / incidents.length
      : 0;

  return (
    <div className="min-h-[calc(100vh-60px)] px-4 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Admin Dashboard</h1>
          <p className="text-sm text-slate-500">
            Complete overview of all incidents and AI analytics
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Live • {total} total incidents
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
        <div className="glass-card p-5 text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {total}
          </div>
          <div className="text-xs text-slate-500 mt-1">Total Incidents</div>
        </div>
        <div className="glass-card p-5 text-center">
          <div className="text-3xl font-bold text-red-400">{pending}</div>
          <div className="text-xs text-slate-500 mt-1">Pending</div>
        </div>
        <div className="glass-card p-5 text-center">
          <div className="text-3xl font-bold text-amber-400">{inProgress}</div>
          <div className="text-xs text-slate-500 mt-1">In Progress</div>
        </div>
        <div className="glass-card p-5 text-center">
          <div className="text-3xl font-bold text-green-400">{resolved}</div>
          <div className="text-xs text-slate-500 mt-1">Resolved</div>
        </div>
        <div className="glass-card p-5 text-center col-span-2 lg:col-span-1">
          <div className="text-3xl font-bold text-purple-400">
            {(avgConfidence * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-slate-500 mt-1">Avg AI Confidence</div>
        </div>
      </div>

      {/* Type Breakdown + Selected Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        {/* Type Breakdown */}
        <div className="glass-card p-5">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Incident Types
          </h3>
          {Object.entries(typeBreakdown).length === 0 ? (
            <p className="text-sm text-slate-600">No data yet</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(typeBreakdown)
                .sort(([, a], [, b]) => b - a)
                .map(([type, count]) => (
                  <div key={type} className="flex items-center gap-3">
                    <span className="text-lg">{getTypeIcon(type)}</span>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-white capitalize">{type}</span>
                        <span className="text-xs text-slate-500">{count}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
                          style={{ width: `${(count / total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Selected Incident Detail */}
        <div className="glass-card p-5 lg:col-span-2">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
            {selectedIncident ? `Incident #${selectedIncident.id}` : "Select an incident to view details"}
          </h3>
          {selectedIncident ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-2xl">
                  {getTypeIcon(selectedIncident.ai_classification.type)}
                </span>
                <span className="text-lg font-semibold text-white capitalize">
                  {selectedIncident.ai_classification.type}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getSeverityClass(
                    selectedIncident.ai_classification.severity
                  )}`}
                >
                  {selectedIncident.ai_classification.severity}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(
                    selectedIncident.status
                  )}`}
                >
                  {selectedIncident.status}
                </span>
              </div>

              <div className="bg-white/3 rounded-xl p-4">
                <p className="text-sm text-slate-300 italic">
                  &quot;{selectedIncident.message}&quot;
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-500 text-xs">AI Explanation</span>
                  <p className="text-slate-300 mt-1 text-xs leading-relaxed">
                    {selectedIncident.ai_classification.explanation}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500 text-xs">Decision Reason</span>
                  <p className="text-slate-300 mt-1 text-xs leading-relaxed">
                    {selectedIncident.decision.reason}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-white/3 rounded-lg p-3">
                  <span className="text-slate-500 block mb-1">Assigned Staff</span>
                  <span className="text-white font-mono">
                    {selectedIncident.decision.assigned_staff.join(", ")}
                  </span>
                </div>
                <div className="bg-white/3 rounded-lg p-3">
                  <span className="text-slate-500 block mb-1">Zone</span>
                  <span className="text-white">{selectedIncident.decision.zone}</span>
                </div>
                <div className="bg-white/3 rounded-lg p-3">
                  <span className="text-slate-500 block mb-1">Confidence</span>
                  <span className="text-white">
                    {(selectedIncident.ai_classification.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              {selectedIncident.vision_result.detected && (
                <div className="flex items-center gap-2 text-xs bg-red-500/5 rounded-lg p-3 border border-red-500/10">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-red-300">
                    Vision: {selectedIncident.vision_result.label} detected (
                    {(selectedIncident.vision_result.confidence * 100).toFixed(0)}% confidence)
                  </span>
                </div>
              )}

              <div className="bg-blue-500/5 rounded-lg p-3 border border-blue-500/10">
                <span className="text-xs text-blue-300">
                  🔊 {selectedIncident.voice_guidance.message}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-40 text-slate-600 text-sm">
              Click on any incident row below to inspect it
            </div>
          )}
        </div>
      </div>

      {/* Incidents Table */}
      <div className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            All Incidents
          </h3>
        </div>

        {loading ? (
          <div className="p-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 shimmer rounded-lg mb-2" />
            ))}
          </div>
        ) : incidents.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-4xl mb-3">📊</div>
            <p className="text-slate-500 text-sm">
              No incidents reported yet. Go to the Guest page to create one.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-500 border-b border-white/5">
                  <th className="text-left px-5 py-3 font-medium">ID</th>
                  <th className="text-left px-5 py-3 font-medium">Type</th>
                  <th className="text-left px-5 py-3 font-medium">Severity</th>
                  <th className="text-left px-5 py-3 font-medium">Status</th>
                  <th className="text-left px-5 py-3 font-medium">Message</th>
                  <th className="text-left px-5 py-3 font-medium">Staff</th>
                  <th className="text-left px-5 py-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((inc, idx) => (
                  <tr
                    key={inc.id}
                    onClick={() => setSelectedIncident(inc)}
                    className={`border-b border-white/3 cursor-pointer transition-all duration-200 hover:bg-white/3 animate-fade-in ${
                      selectedIncident?.id === inc.id ? "bg-white/5" : ""
                    }`}
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <td className="px-5 py-3 font-mono text-xs text-slate-400">
                      #{inc.id}
                    </td>
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-2">
                        {getTypeIcon(inc.ai_classification.type)}
                        <span className="capitalize text-white">
                          {inc.ai_classification.type}
                        </span>
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${getSeverityClass(
                          inc.ai_classification.severity
                        )}`}
                      >
                        {inc.ai_classification.severity}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${getStatusClass(
                          inc.status
                        )}`}
                      >
                        {inc.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-400 max-w-[200px] truncate">
                      {inc.message}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500 font-mono">
                      {inc.decision.assigned_staff.join(", ")}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {new Date(inc.timestamp).toLocaleTimeString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
