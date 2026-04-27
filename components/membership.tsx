export function Membership() {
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
      benefits: [
        "Unlimited access",
        "25% slot discount",
        "Reserved PC slot",
        "Free tournaments",
        "Exclusive events",
        "Priority support",
      ],
      featured: true,
      icon: "🏆",
    },
    {
      name: "Team Plan",
      price: "₹2999",
      period: "/month",
      description: "For competitive teams and esports groups",
      benefits: [
        "5 member slots",
        "Custom team setup",
        "Team tournaments",
        "50 hours/month",
        "Dedicated support",
        "Event hosting rights",
      ],
      icon: "👥",
    },
  ]

  return (
    <section id="pricing" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-block mb-6 px-4 py-2 bg-muted rounded-full">
            <p className="text-muted-foreground text-sm font-bold tracking-widest">MEMBERSHIP TIERS</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">Choose Your Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Unlock premium gaming at Rivals with plans designed for every type of gamer
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-border" />
            <div className="w-1.5 h-1.5 bg-foreground rounded-full" />
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-border" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`relative group rounded-2xl transition-all duration-500 hover:scale-105 fade-in ${
                plan.featured ? "animation-delay-200" : idx === 0 ? "animation-delay-100" : "animation-delay-300"
              }`}
            >
              <div
                className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                  plan.featured
                    ? "bg-gradient-to-br from-foreground/10 to-foreground/5 border-2 border-foreground"
                    : "bg-secondary border border-border group-hover:border-foreground/50"
                }`}
              />

              <div className="relative p-8 md:p-10">
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1.5 bg-foreground text-background rounded-full text-xs font-bold tracking-wider animate-pulse">
                      MOST POPULAR
                    </div>
                  </div>
                )}

                <div className="mb-8">
                  <div className="text-5xl mb-4">{plan.icon}</div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                </div>

                <div className="mb-8 pb-8 border-b border-border/50">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl md:text-6xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-foreground text-sm">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          plan.featured ? "bg-foreground/20" : "bg-muted"
                        }`}
                      >
                        <div className="w-1.5 h-1.5 bg-foreground rounded-full" />
                      </div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 px-6 rounded-xl font-bold tracking-wider transition-all duration-300 ${
                    plan.featured
                      ? "bg-foreground text-background hover:bg-foreground/90 hover:shadow-2xl hover:shadow-foreground/20"
                      : "bg-secondary text-foreground border border-border hover:bg-muted hover:border-foreground/50"
                  }`}
                >
                  SELECT PLAN
                </button>

                <div
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r rounded-b-2xl transition-all duration-300 ${
                    plan.featured
                      ? "from-foreground to-foreground/50 opacity-100"
                      : "from-transparent via-border to-transparent opacity-0 group-hover:opacity-100"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm">
            All plans include access to our premium gaming setup. Switch anytime with no hidden fees.
          </p>
        </div>
      </div>
    </section>
  )
}
