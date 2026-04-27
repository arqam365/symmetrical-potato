"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const games = [
  { name: "Valorant", type: "PC", fps: "60fps+", specs: "RTX 3060, i7-10700K", emoji: "🎯" },
  { name: "Fortnite", type: "PC / Console", fps: "120fps+", specs: "RTX 4080, i9-13900K", emoji: "⚡" },
  { name: "Dota 2", type: "PC", fps: "120fps+", specs: "RTX 3080, i9-12900K", emoji: "🗡️" },
  { name: "CS2", type: "PC", fps: "240fps+", specs: "RTX 4090, i9-13900KS", emoji: "💣" },
  { name: "Call of Duty", type: "Console", fps: "120fps+", specs: "PS5 / Xbox Series X", emoji: "🔫" },
  { name: "Warframe", type: "PC / Console", fps: "144fps+", specs: "RTX 4070, i7-12700K", emoji: "🚀" },
]

export function GameCatalog() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="games"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 px-4 bg-secondary/20"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-12 reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 italic">Game Catalog</h2>
          <p className="text-muted-foreground text-lg">
            Ultra-high performance setups optimized for competitive gaming
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((game, i) => (
            <div
              key={game.name}
              className={`group card-lift bg-card border border-border rounded-xl p-6 hover:border-foreground/30 reveal ${isVisible ? "visible" : ""}`}
              style={{
                transitionDelay: isVisible ? `${i * 80 + 100}ms` : "0ms",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{game.emoji}</span>
                <h3 className="text-xl font-bold text-foreground">{game.name}</h3>
              </div>

              <div className="space-y-2 mb-5">
                {[
                  { key: "Platform", val: game.type },
                  { key: "Target FPS", val: game.fps },
                  { key: "Hardware", val: game.specs },
                ].map(({ key, val }) => (
                  <div key={key} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{key}</span>
                    <span className="text-foreground font-medium text-right max-w-[55%] truncate">{val}</span>
                  </div>
                ))}
              </div>

              <div className="h-px bg-border mb-5 group-hover:bg-foreground/20 transition-colors duration-300" />

              <button className="gaming-button w-full border border-border text-foreground py-2 rounded-lg font-medium hover:bg-secondary hover:border-foreground/40 transition-all duration-300 text-sm tracking-wide">
                View Setups →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
