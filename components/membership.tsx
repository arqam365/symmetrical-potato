"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const plans = [
  {
    name: "Daily Pass",
    price: "₹199",
    period: "/day",
    description: "Perfect for casual gaming sessions",
    benefits: ["Up to 3 hours access", "10% slot discount", "Priority booking", "Tournament entry"],
    icon: "⚡",
  },
  {
    name: "Pro Member",
    price: "₹999",
    period: "/month",
    description: "Our most popular choice for serious gamers",
    benefits: ["Unlimited access", "25% slot discount", "Reserved PC slot", "Free tournaments", "Exclusive events", "Priority support"],
    featured: true,
    icon: "🏆",
  },
  {
    name: "Team Plan",
    price: "₹2,999",
    period: "/month",
    description: "For competitive teams and esports groups",
    benefits: ["5 member slots", "Custom team setup", "Team tournaments", "50 hours/month", "Dedicated support", "Event hosting rights"],
    icon: "👥",
  },
]

export function Membership() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="pricing"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 px-4 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-20 reveal ${isVisible ? "visible" : ""}`}>
          <div className="inline-block mb-6 px-4 py-2 bg-muted rounded-full">
            <p className="text-muted-foreground text-xs font-black tracking-[0.25em]">MEMBERSHIP TIERS</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-foreground mb-6 leading-tight">
            Choose Your<br />Experience
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Unlock premium gaming at Rivals with plans designed for every type of gamer
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-border max-w-[200px]" />
            <div className="w-1.5 h-1.5 bg-foreground rounded-full" />
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-border max-w-[200px]" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`group relative rounded-2xl reveal ${isVisible ? "visible" : ""}`}
              style={{ transitionDelay: isVisible ? `${i * 120 + 100}ms` : "0ms" }}
            >
              <div
                className={`relative rounded-2xl overflow-hidden transition-all duration-500 h-full ${
                  plan.featured
                    ? "border-2 border-foreground bg-gradient-to-br from-foreground/10 to-foreground/5 scale-[1.03] shadow-2xl"
                    : "border border-border bg-secondary hover:border-foreground/40 hover:scale-[1.02]"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-px left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-foreground to-transparent" />
                )}

                <div className="p-8 md:p-10 flex flex-col h-full">
                  {plan.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-foreground text-background rounded-full text-xs font-black tracking-wider">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="mb-8">
                    <div
                      className="text-5xl mb-4 inline-block"
                      style={{ animation: isVisible ? `float ${3 + i}s ${i * 0.5}s ease-in-out infinite` : "none" }}
                    >
                      {plan.icon}
                    </div>
                    <h3 className="text-2xl font-black text-foreground mb-1">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm">{plan.description}</p>
                  </div>

                  <div className="mb-8 pb-8 border-b border-border/50">
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-black text-foreground">{plan.price}</span>
                      <span className="text-muted-foreground text-sm">{plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-10 flex-1">
                    {plan.benefits.map((benefit, bi) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-3 text-sm text-foreground"
                        style={{
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? "translateX(0)" : "translateX(-8px)",
                          transition: `opacity 0.4s ease, transform 0.4s ease`,
                          transitionDelay: isVisible ? `${bi * 60 + i * 120 + 400}ms` : "0ms",
                        }}
                      >
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.featured ? "bg-foreground/20" : "bg-muted"}`}>
                          <div className="w-1.5 h-1.5 bg-foreground rounded-full" />
                        </div>
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`gaming-button w-full py-4 rounded-xl font-black tracking-wider transition-all duration-300 text-sm ${
                      plan.featured
                        ? "bg-foreground text-background hover:bg-foreground/90 hover:shadow-xl"
                        : "bg-muted text-foreground border border-border hover:border-foreground/50 hover:bg-secondary"
                    }`}
                  >
                    SELECT PLAN
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center reveal ${isVisible ? "visible" : ""}`} style={{ transitionDelay: "500ms" }}>
          <p className="text-muted-foreground text-sm">
            All plans include access to our premium gaming setup. Switch anytime with no hidden fees.
          </p>
        </div>
      </div>
    </section>
  )
}
