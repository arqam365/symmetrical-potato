"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function BookingCTA() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 px-4 relative overflow-hidden border-y border-border"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, color-mix(in oklch, var(--foreground) 6%, transparent), transparent)",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center z-10">
        <div className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 italic">Ready to Game?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            No more WhatsApp messages. Book instantly, pay securely, game immediately.
          </p>
        </div>

        <div
          className={`flex flex-col sm:flex-row gap-3 justify-center reveal ${isVisible ? "visible" : ""}`}
          style={{ transitionDelay: "150ms" }}
        >
          <input
            type="text"
            placeholder="Enter your name"
            className="flex-1 px-5 py-3.5 bg-secondary border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-colors duration-300 text-sm"
          />
          <input
            type="tel"
            placeholder="Your phone number"
            className="flex-1 px-5 py-3.5 bg-secondary border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-colors duration-300 text-sm"
          />
          <button className="gaming-button glow-ring bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-bold hover:opacity-90 transition whitespace-nowrap text-sm tracking-wide">
            Get Started →
          </button>
        </div>

        <p
          className={`mt-5 text-xs text-muted-foreground reveal ${isVisible ? "visible" : ""}`}
          style={{ transitionDelay: "250ms" }}
        >
          No registration required · Instant confirmation · Open 10 AM – 11 PM
        </p>
      </div>
    </section>
  )
}
