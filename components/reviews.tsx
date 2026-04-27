"use client"

import { useState, useEffect } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const reviews = [
  {
    name: "Arjun K.",
    role: "Competitive Gamer",
    text: "The setup quality and tournament opportunities at Rivals are unmatched. Best gaming cafe in the city.",
    rating: 5,
    initials: "AK",
  },
  {
    name: "Priya S.",
    role: "Esports Enthusiast",
    text: "Instant booking, zero WhatsApp chaos, and amazing community. This is how gaming cafes should operate.",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Dev T.",
    role: "Pro Player",
    text: "I use Rivals for practice before tournaments. The hardware is top-tier and staff is very supportive.",
    rating: 5,
    initials: "DT",
  },
]

export function Reviews() {
  const { ref, isVisible } = useScrollAnimation()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    const timer = setInterval(() => setActive((a) => (a + 1) % reviews.length), 4000)
    return () => clearInterval(timer)
  }, [isVisible])

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-20 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-12 reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">What Gamers Say</h2>
          <p className="text-muted-foreground text-lg">Trusted by the competitive gaming community</p>
        </div>

        {/* Featured large review */}
        <div className={`relative mb-8 reveal ${isVisible ? "visible" : ""}`} style={{ transitionDelay: "100ms" }}>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
            <div className="flex gap-1 justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-foreground text-xl">★</span>
              ))}
            </div>
            <div
              key={active}
              style={{ animation: "fadeIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards" }}
            >
              <p className="text-xl md:text-2xl text-foreground italic leading-relaxed mb-8">
                "{reviews[active].text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm">
                  {reviews[active].initials}
                </div>
                <div className="text-left">
                  <div className="font-bold text-foreground">{reviews[active].name}</div>
                  <div className="text-sm text-muted-foreground">{reviews[active].role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex gap-2 justify-center mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: active === i ? "24px" : "8px",
                  height: "8px",
                  background: active === i ? "var(--foreground)" : "var(--border)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid md:grid-cols-3 gap-4">
          {reviews.map((review, i) => (
            <button
              key={review.name}
              onClick={() => setActive(i)}
              className={`text-left bg-card border rounded-xl p-5 transition-all duration-300 reveal ${isVisible ? "visible" : ""} ${active === i ? "border-foreground/50 bg-card" : "border-border opacity-60 hover:opacity-80"}`}
              style={{ transitionDelay: isVisible ? `${i * 80 + 300}ms` : "0ms" }}
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <span key={j} className="text-foreground text-xs">★</span>
                ))}
              </div>
              <p className="text-muted-foreground text-sm italic line-clamp-2 mb-3">"{review.text}"</p>
              <div className="font-semibold text-foreground text-sm">{review.name}</div>
              <div className="text-xs text-muted-foreground">{review.role}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
