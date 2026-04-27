export function Reviews() {
  const reviews = [
    {
      name: "Arjun K.",
      role: "Competitive Gamer",
      text: "The setup quality and tournament opportunities at Rivals are unmatched. Best gaming cafe in the city.",
      rating: 5,
    },
    {
      name: "Priya S.",
      role: "Esports Enthusiast",
      text: "Instant booking, zero WhatsApp chaos, and amazing community. This is how gaming cafes should operate.",
      rating: 5,
    },
    {
      name: "Dev T.",
      role: "Pro Player",
      text: "I use Rivals for practice before tournaments. The hardware is top-tier and staff is very supportive.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What Gamers Say</h2>
          <p className="text-muted-foreground text-lg">Trusted by the competitive gaming community</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.name} className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-primary">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-foreground mb-6 italic">"{review.text}"</p>

              <div>
                <div className="font-semibold text-foreground">{review.name}</div>
                <div className="text-sm text-muted-foreground">{review.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
