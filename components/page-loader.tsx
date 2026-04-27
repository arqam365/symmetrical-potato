"use client"

import { useEffect, useState } from "react"

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const steps = [20, 45, 70, 88, 100]
    const timings = [200, 450, 750, 1100, 1600]
    const timers = steps.map((val, i) =>
      setTimeout(() => setProgress(val), timings[i])
    )
    const exitTimer = setTimeout(() => setFadeOut(true), 1800)
    const doneTimer = setTimeout(() => setIsLoading(false), 2100)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      style={{
        transition: "opacity 0.3s ease, transform 0.3s ease",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "auto",
      }}
    >
      <div className="flex flex-col items-center gap-8 px-8">
        <div className="relative">
          <span
            className="text-4xl font-black tracking-[0.2em] text-foreground uppercase"
            style={{ fontStyle: "italic" }}
          >
            RIVALS
          </span>
          <span
            className="absolute -bottom-1 left-0 h-0.5 bg-foreground"
            style={{
              width: `${progress}%`,
              transition: "width 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </div>

        <div className="w-56 flex flex-col gap-2">
          <div className="w-full h-px bg-border overflow-hidden rounded-full">
            <div
              className="h-full bg-foreground rounded-full"
              style={{
                width: `${progress}%`,
                transition: "width 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-muted-foreground tracking-widest">
            <span>LOADING</span>
            <span>{progress}%</span>
          </div>
        </div>

        <div className="flex gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-1 bg-foreground rounded-full"
              style={{
                height: "16px",
                animation: `barDance 1.2s ease-in-out ${i * 0.15}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes barDance {
          0%, 100% { transform: scaleY(0.3); opacity: 0.4; }
          50% { transform: scaleY(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
