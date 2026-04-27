"use client"

import { useScrollAnimation, useCountUp } from "@/hooks/use-scroll-animation"

const stats = [
  { label: "Active Gamers", value: 500, suffix: "+", description: "Daily active members" },
  { label: "Gaming PCs", value: 50, suffix: "+", description: "High-end gaming systems" },
  { label: "Tournaments Hosted", value: 200, suffix: "+", description: "Annual esports events" },
  { label: "Years of Excellence", value: 10, suffix: "+", description: "Industry experience" },
]

function StatCard({ stat, isVisible, index }: { stat: typeof stats[0]; isVisible: boolean; index: number }) {
  const count = useCountUp(stat.value, isVisible)
  return (
    <div
      className={`text-center reveal ${isVisible ? "visible" : ""}`}
      style={{ transitionDelay: isVisible ? `${index * 100 + 100}ms` : "0ms" }}
    >
      <div className="text-5xl sm:text-6xl font-black text-foreground mb-2 tabular-nums">
        {count}{stat.suffix}
      </div>
      <h3 className="text-base font-semibold text-foreground mb-1">{stat.label}</h3>
      <p className="text-sm text-muted-foreground">{stat.description}</p>
    </div>
  )
}

export function Stats() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-20 bg-secondary/20 border-y border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4 italic">By The Numbers</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Rivals delivers proven results with industry-leading infrastructure and community engagement.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} isVisible={isVisible} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
