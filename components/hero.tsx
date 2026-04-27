export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 min-h-screen flex items-center justify-center bg-background page-transition">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight slide-in-left italic tracking-tight">
          Premium Gaming Platform for Competitors
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance leading-relaxed fade-in animation-delay-200">
          High-performance PC and console setups, real-time booking, and a thriving community of competitive gamers.
          Your next victory awaits.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 scale-in">
          <button className="gaming-button bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-80 transition text-lg shadow-lg">
            Book a Slot Now
          </button>
          <button className="gaming-button border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/10 transition text-lg">
            Learn More
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-16 max-w-2xl mx-auto">
          {[
            { value: "10 AM - 11 PM", label: "Operating Hours" },
            { value: "50+", label: "Gaming PCs" },
            { value: "120fps+", label: "High Performance" },
          ].map((stat, i) => (
            <div
              key={stat.value}
              className="card-lift bg-card/50 border border-border rounded-lg p-4 transition-all duration-500"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
