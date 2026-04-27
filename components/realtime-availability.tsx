"use client"

import { useState, useRef } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const slots = [
  { time: "10:00", available: 12, total: 25 },
  { time: "12:00", available: 5, total: 25 },
  { time: "14:00", available: 18, total: 25 },
  { time: "16:00", available: 22, total: 25 },
  { time: "18:00", available: 3, total: 25 },
  { time: "20:00", available: 25, total: 25 },
]

const pricing = [
  { label: "Casual Gaming", price: "₹199/hr", desc: "Standard gaming PC with RTX 3060" },
  { label: "Pro Setup", price: "₹399/hr", desc: "High-end RTX 4080 with 144Hz monitor" },
]

export function RealtimeAvailability() {
  const [timeSlot, setTimeSlot] = useState("14:00")
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="availability"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 px-4 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-12 reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Real-Time Seat Availability</h2>
          <p className="text-muted-foreground text-lg">Check availability instantly and book your preferred setup</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div
            className={`bg-card border border-border rounded-xl p-8 reveal-left ${isVisible ? "visible" : ""}`}
            style={{ transitionDelay: "100ms" }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">Today's Schedule</h3>
            <div className="space-y-3">
              {slots.map((slot, i) => {
                const pct = (slot.available / slot.total) * 100
                const isSelected = timeSlot === slot.time
                const urgency = pct < 20 ? "text-destructive" : pct < 50 ? "text-yellow-400" : "text-foreground"
                return (
                  <button
                    key={slot.time}
                    onClick={() => setTimeSlot(slot.time)}
                    className="w-full text-left p-4 rounded-lg border transition-all duration-300"
                    style={{
                      background: isSelected ? "color-mix(in oklch, var(--primary) 15%, transparent)" : "color-mix(in oklch, var(--secondary) 50%, transparent)",
                      borderColor: isSelected ? "var(--primary)" : "var(--border)",
                      transform: isSelected ? "translateX(4px)" : "translateX(0)",
                      transitionDelay: isVisible ? `${i * 60 + 200}ms` : "0ms",
                    }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">{slot.time}</span>
                      <span className={`text-sm font-medium ${urgency}`}>
                        {slot.available}/{slot.total} available
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: isVisible ? `${pct}%` : "0%",
                          background: pct < 20 ? "var(--destructive)" : pct < 50 ? "#facc15" : "var(--foreground)",
                          transitionDelay: isVisible ? `${i * 80 + 400}ms` : "0ms",
                        }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className={`bg-card border border-border rounded-xl p-8 reveal-right ${isVisible ? "visible" : ""}`}
            style={{ transitionDelay: "200ms" }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Pricing for <span className="text-primary font-bold">{timeSlot}</span>
            </h3>
            <div className="space-y-4">
              {pricing.map((tier, i) => (
                <div
                  key={tier.label}
                  className="card-lift bg-secondary/50 rounded-lg p-5 border border-transparent hover:border-border transition-all duration-300 cursor-pointer"
                  style={{
                    transitionDelay: isVisible ? `${i * 100 + 400}ms` : "0ms",
                  }}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-foreground font-semibold">{tier.label}</span>
                    <span className="text-2xl font-black text-foreground">{tier.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{tier.desc}</p>
                </div>
              ))}
              <button className="gaming-button glow-ring w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-bold hover:opacity-90 transition mt-4 tracking-wide">
                Book This Slot
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
