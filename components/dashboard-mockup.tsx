"use client"

import { useState, useEffect } from "react"

export function DashboardMockup() {
  const [activeChart, setActiveChart] = useState(0)
  const [animatedValues, setAnimatedValues] = useState([30, 45, 60])

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimatedValues([Math.random() * 100, Math.random() * 100, Math.random() * 100])
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-background via-background/50 to-background border border-primary/30 p-6 flex flex-col justify-between neon-glow overflow-hidden relative">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[20px_20px]" />
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-primary/20">
          <h3 className="text-lg font-semibold text-primary">Analytics Dashboard</h3>
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setActiveChart(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeChart === i ? "bg-primary w-6" : "bg-primary/30 hover:bg-primary/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Charts Container */}
      <div className="relative z-10 flex-grow flex flex-col gap-4">
        {/* Bar Chart */}
        <div className="flex items-end gap-2 h-32">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex-1 rounded-t-lg bg-gradient-to-t from-primary via-primary/60 to-accent/40 relative group cursor-pointer transition-all hover:from-accent hover:via-primary hover:to-primary/40"
              style={{
                height: `${30 + Math.sin(i * 0.5 + Date.now() / 2000) * 40}%`,
                boxShadow: "0 0 15px rgba(0, 255, 255, 0.5)",
              }}
            >
              <div className="absolute -top-8 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-primary font-semibold">
                  {Math.round(30 + Math.sin(i * 0.5 + Date.now() / 2000) * 40)}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            { label: "Users", value: "12.5K", color: "from-primary" },
            { label: "Growth", value: "+24%", color: "from-accent" },
            { label: "Activity", value: "8.3K", color: "from-primary" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`rounded-lg bg-gradient-to-br ${stat.color} to-transparent/20 border border-primary/30 p-3 text-center hover:border-accent transition-all`}
              style={{
                boxShadow: `0 0 10px ${stat.color === "from-accent" ? "rgba(255, 0, 127, 0.4)" : "rgba(0, 255, 255, 0.4)"}`,
              }}
            >
              <p className="text-xs text-foreground/60 mb-1">{stat.label}</p>
              <p className="text-sm font-bold text-primary">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Status Indicator */}
      <div className="relative z-10 pt-4 border-t border-primary/20 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-xs text-foreground/50">Live Data • Connected</span>
      </div>
    </div>
  )
}
