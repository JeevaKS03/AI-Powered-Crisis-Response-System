"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Ambient background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/3 rounded-full blur-3xl pointer-events-none" />

      <div
        className={`text-center max-w-3xl transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          AI-Powered Crisis Response
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          <span className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Intelligent
          </span>
          <br />
          <span className="bg-gradient-to-r from-red-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
            Crisis Response
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-400 max-w-xl mx-auto mb-12 leading-relaxed">
          AI-driven incident classification, smart decision-making, and
          real-time emergency coordination — all in one platform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/guest"
            className="group relative px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold rounded-2xl shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              🚨 Report Emergency
            </span>
          </Link>

          <Link
            href="/staff"
            className="px-8 py-4 border border-white/10 text-slate-300 font-medium rounded-2xl hover:bg-white/5 hover:border-white/20 transition-all duration-300"
          >
            👷 Staff Panel
          </Link>

          <Link
            href="/admin"
            className="px-8 py-4 border border-white/10 text-slate-300 font-medium rounded-2xl hover:bg-white/5 hover:border-white/20 transition-all duration-300"
          >
            📊 Admin Dashboard
          </Link>
        </div>
      </div>

      {/* Bottom feature cards */}
      <div
        className={`mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl w-full transition-all duration-1000 delay-300 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {[
          {
            icon: "🧠",
            title: "AI Classification",
            desc: "Gemini AI instantly classifies incidents by type and severity",
          },
          {
            icon: "⚡",
            title: "Smart Dispatch",
            desc: "Automated staff assignment based on severity & zone mapping",
          },
          {
            icon: "📡",
            title: "Real-time Tracking",
            desc: "Live incident monitoring from report to resolution",
          },
        ].map((f, i) => (
          <div
            key={i}
            className="glass-card p-6 text-center hover:border-white/15 transition-all duration-300 hover:translate-y-[-2px]"
          >
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-sm font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
