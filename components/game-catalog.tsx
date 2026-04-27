export function GameCatalog() {
  const games = [
    { name: "Valorant", type: "PC", min: "60fps", specs: "RTX 3060, i7-10700K" },
    { name: "Fortnite", type: "PC/Console", min: "120fps", specs: "RTX 4080, i9-13900K" },
    { name: "Dota 2", type: "PC", min: "120fps", specs: "RTX 3080, i9-12900K" },
    { name: "CS:GO", type: "PC", min: "240fps", specs: "RTX 4090, i9-13900KS" },
    { name: "Call of Duty", type: "Console", min: "120fps", specs: "PS5/Xbox Series X" },
    { name: "Warframe", type: "PC/Console", min: "144fps", specs: "RTX 4070, i7-12700K" },
  ]

  return (
    <section id="games" className="py-20 px-4 bg-secondary/30 page-transition">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 slide-in-left">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 italic">Game Catalog</h2>
          <p className="text-muted-foreground text-lg">
            Ultra-high performance setups optimized for competitive gaming
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((game, i) => (
            <div
              key={game.name}
              className="card-lift bg-card border border-border rounded-lg p-6 hover:border-primary/50 fade-in"
              style={{ animationDelay: `${i * 75}ms` }}
            >
              <h3 className="text-xl font-bold text-foreground mb-3">{game.name}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Platform:</span>
                  <span className="text-primary font-semibold">{game.type}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Target FPS:</span>
                  <span className="text-primary font-semibold">{game.min}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Hardware:</span>
                  <span className="text-foreground text-xs text-right">{game.specs}</span>
                </div>
              </div>
              <button className="gaming-button w-full border border-primary text-primary py-2 rounded-lg hover:bg-primary/10 transition font-medium">
                View Setups
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
