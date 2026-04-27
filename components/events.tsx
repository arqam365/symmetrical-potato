"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const events = [
  {
    date: "JAN 25",
    title: "Friday Night Valorant Clash",
    entryFee: "₹500",
    prize: "₹10,000",
    players: "32",
    status: "Accepting",
    statusColor: "text-green-400",
    emoji: "🎯",
  },
  {
    date: "FEB 1",
    title: "Counter-Strike 2 Championship",
    entryFee: "₹1,000",
    prize: "₹50,000",
    players: "12 teams",
    status: "Filling Up",
    statusColor: "text-yellow-400",
    emoji: "💣",
    featured: true,
  },
  {
    date: "FEB 8",
    title: "Console Gaming League",
    entryFee: "₹300",
    prize: "₹5,000",
    players: "64",
    status: "Accepting",
    statusColor: "text-green-400",
    emoji: "🎮",
  },
]

export function Events() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="events"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 px-4 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-12 reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Events & Tournaments</h2>
          <p className="text-muted-foreground text-lg">Compete, win prizes, build your gaming reputation</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <div
              key={event.title}
              className={`group relative bg-card border rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl reveal ${isVisible ? "visible" : ""} ${event.featured ? "border-foreground/40" : "border-border hover:border-foreground/30"}`}
              style={{ transitionDelay: isVisible ? `${i * 100 + 100}ms` : "0ms" }}
            >
              {event.featured && (
                <div className="absolute top-3 right-3 z-10 px-2 py-0.5 bg-foreground text-background text-xs font-bold rounded-full tracking-wider animate-pulse">
                  HOT
                </div>
              )}

              <div className="relative bg-gradient-to-br from-foreground/10 to-foreground/5 p-6 border-b border-border overflow-hidden">
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, color-mix(in oklch, var(--foreground) 8%, transparent), transparent)",
                  }}
                />
                <span className="text-3xl mb-3 block">{event.emoji}</span>
                <div className="text-sm font-black text-muted-foreground tracking-widest mb-2">{event.date}</div>
                <h3 className="text-lg font-bold text-foreground leading-tight">{event.title}</h3>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { k: "Entry Fee", v: event.entryFee, bold: true },
                    { k: "Prize Pool", v: event.prize, bold: true },
                    { k: "Players", v: event.players, bold: false },
                    { k: "Status", v: event.status, bold: false, color: event.statusColor },
                  ].map(({ k, v, bold, color }) => (
                    <div key={k}>
                      <div className="text-muted-foreground text-xs mb-1">{k}</div>
                      <div className={`font-bold ${bold ? "text-foreground text-base" : ""} ${color ?? "text-foreground"}`}>{v}</div>
                    </div>
                  ))}
                </div>

                <button className="gaming-button w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:opacity-90 transition-all duration-300 tracking-wide text-sm">
                  Register Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
