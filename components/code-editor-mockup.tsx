"use client"

import { useState, useEffect } from "react"

export function CodeEditorMockup() {
  const [lineNum, setLineNum] = useState(0)

  const codeLines = [
    "import { createOptimizedUI } from '@vera/design'",
    "",
    "const portfolio = {",
    "  skills: ['React', 'TypeScript', 'UX Design'],",
    "  passion: 'Building intuitive digital experiences',",
    "  focus: ['Healthcare', 'EdTech', 'Startups'],",
    "  current: 'Crafting elegant solutions',",
    "}",
    "",
    "export default portfolio",
  ]

  useEffect(() => {
    if (lineNum < codeLines.length) {
      const timer = setTimeout(() => setLineNum(lineNum + 1), 150)
      return () => clearTimeout(timer)
    }
  }, [lineNum])

  return (
    <div className="w-full max-w-lg">
      {/* Editor Header */}
      <div className="bg-background/80 border border-primary/30 rounded-t-lg p-4 flex items-center gap-3 backdrop-blur-sm">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-accent/60" />
          <div className="w-3 h-3 rounded-full bg-primary/60" />
          <div className="w-3 h-3 rounded-full bg-primary/40" />
        </div>
        <span className="text-xs text-foreground/60 font-mono ml-auto">portfolio.ts</span>
      </div>

      {/* Editor Content */}
      <div className="bg-background border border-primary/30 border-t-0 rounded-b-lg p-6 font-mono text-sm overflow-hidden">
        <div className="space-y-1">
          {codeLines.map((line, idx) => (
            <div key={idx} className="flex gap-4 min-h-6">
              <span className="text-foreground/40 select-none w-6 text-right flex-shrink-0">{idx + 1}</span>
              <div className="flex-1">
                {idx < lineNum ? (
                  <div className="inline">
                    {line.split(/(\b\w+\b|[{}():;,])/g).map((token, i) => {
                      if (!token) return null
                      // Keywords
                      if (["import", "const", "from", "export", "default"].includes(token)) {
                        return (
                          <span key={i} className="text-primary font-semibold">
                            {token}
                          </span>
                        )
                      }
                      // Strings
                      if (token.startsWith("'") || token.startsWith('"') || token.startsWith("@")) {
                        return (
                          <span key={i} className="text-accent">
                            {token}
                          </span>
                        )
                      }
                      // Object keys
                      if (["{", "}", "[", "]", "(", ")", ":", ";", ","].includes(token)) {
                        return (
                          <span key={i} className="text-primary/70">
                            {token}
                          </span>
                        )
                      }
                      return <span key={i}>{token}</span>
                    })}
                  </div>
                ) : null}
                {idx === lineNum && <span className="animate-pulse text-primary">▌</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-20 blur rounded-lg -z-10 transition-opacity duration-300" />
    </div>
  )
}
