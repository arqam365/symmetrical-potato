export function BookingCTA() {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-primary/20 to-primary/10 border-y border-border">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Game?</h2>
        <p className="text-lg text-muted-foreground mb-8">
          No more WhatsApp messages. Book instantly, pay securely, game immediately.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="text"
            placeholder="Enter your name"
            className="px-6 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
          />
          <input
            type="tel"
            placeholder="Your phone number"
            className="px-6 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
          />
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition whitespace-nowrap">
            Get Started
          </button>
        </div>
      </div>
    </section>
  )
}
