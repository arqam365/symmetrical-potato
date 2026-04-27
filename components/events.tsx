export function Events() {
  const events = [
    {
      date: "JAN 25",
      title: "Friday Night Valorant Clash",
      entryFee: "₹500",
      prize: "₹10,000",
      players: "32",
      status: "Accepting",
    },
    {
      date: "FEB 1",
      title: "Counter-Strike 2 Championship",
      entryFee: "₹1000",
      prize: "₹50,000",
      players: "12 teams",
      status: "Filling Up",
    },
    {
      date: "FEB 8",
      title: "Console Gaming League",
      entryFee: "₹300",
      prize: "₹5,000",
      players: "64",
      status: "Accepting",
    },
  ]

  return (
    <section id="events" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Events & Tournaments</h2>
          <p className="text-muted-foreground text-lg">Compete, win prizes, build your gaming reputation</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.title}
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition"
            >
              <div className="bg-gradient-to-r from-primary/20 to-primary/10 p-6 border-b border-border">
                <div className="text-sm font-bold text-primary mb-2">{event.date}</div>
                <h3 className="text-xl font-bold text-foreground">{event.title}</h3>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground mb-1">Entry Fee</div>
                    <div className="font-bold text-primary">{event.entryFee}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Prize Pool</div>
                    <div className="font-bold text-primary">{event.prize}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Players</div>
                    <div className="font-bold text-foreground">{event.players}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Status</div>
                    <div className="font-bold text-foreground">{event.status}</div>
                  </div>
                </div>

                <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:opacity-90 transition">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
