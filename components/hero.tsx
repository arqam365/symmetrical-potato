"use client"

import { useEffect, useRef } from "react"

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 4,
}))

const stats = [
  { value: "10 AM – 11 PM", label: "Operating Hours" },
  { value: "50+", label: "Gaming PCs" },
  { value: "240fps+", label: "High Performance" },
]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const onScroll = () => {
      const y = window.scrollY
      section.style.setProperty("--parallax-y", `${y * 0.25}px`)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 pb-20 px-4 min-h-screen flex items-center justify-center bg-background overflow-hidden"
    >
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, color-mix(in oklch, var(--foreground) 5%, transparent), transparent)",
          transform: "translateY(var(--parallax-y, 0))",
        }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-foreground/20 pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animation: `float ${p.duration}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center z-10">
        <div
          className="inline-block mb-6 px-4 py-1.5 border border-border rounded-full text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase"
          style={{ animation: "fadeIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both" }}
        >
          Jhansi's Premier Gaming Destination
        </div>

        <h1
          className="text-6xl md:text-8xl font-black text-foreground mb-6 leading-none italic tracking-tight"
          style={{ animation: "slideInLeft 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both" }}
        >
          Premium Gaming
          <br />
          <span className="relative inline-block">
            Platform
            <span
              className="absolute -bottom-1 left-0 h-1 bg-foreground rounded-full"
              style={{ animation: "expandWidth 0.8s cubic-bezier(0.16,1,0.3,1) 1s both" }}
            />
          </span>
          <br />
          for Competitors
        </h1>

        <p
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ animation: "fadeIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.5s both" }}
        >
          High-performance PC and console setups, real-time booking, and a thriving community of competitive gamers.
          Your next victory awaits.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          style={{ animation: "fadeIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.7s both" }}
        >
          <button className="gaming-button glow-ring bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg shadow-lg">
            Book a Slot Now
          </button>
          <button className="gaming-button border-2 border-border text-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:border-foreground/50 transition-colors duration-300">
            Learn More
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {stats.map((stat, i) => (
            <div
              key={stat.value}
              className="card-lift shimmer bg-card/50 border border-border rounded-lg p-4"
              style={{
                animation: `fadeIn 0.7s cubic-bezier(0.16,1,0.3,1) ${0.9 + i * 0.1}s both`,
              }}
            >
              <div className="text-xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes expandWidth {
          from { width: 0; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  )
}
