"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const values = [
  { title: "Community First", desc: "Building a space where gamers feel at home" },
  { title: "Premium Experience", desc: "Top-tier hardware and flawless performance" },
  { title: "Competitive Spirit", desc: "Hosting tournaments and fostering esports" },
  { title: "Growth & Innovation", desc: "Constantly upgrading our facilities and services" },
]

export function FoundersStory() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-20 px-4 bg-background border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Our Story</h2>
          <div
            className="h-0.5 bg-foreground mx-auto rounded-full"
            style={{
              width: isVisible ? "96px" : "0px",
              transition: "width 0.8s cubic-bezier(0.16,1,0.3,1) 300ms",
            }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className={`reveal-left ${isVisible ? "visible" : ""}`} style={{ transitionDelay: "100ms" }}>
            <h3 className="text-2xl font-black text-foreground mb-6">Sachin & Klara</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                What started as a shared passion became a mission. Sachin and Klara saw something missing in Jhansi's
                gaming community — a place where gamers of all levels could gather, compete, and belong.
              </p>
              <p>
                As both competitive gamers and community builders, they envisioned Rivals as more than just a cafe.
                It's a home for everyone who lives and breathes gaming. A space where you can practice for tournaments,
                celebrate victories with friends, or simply escape into your favorite worlds.
              </p>
              <p>
                Today, Rivals stands as Jhansi's premier gaming destination — built on dedication, technical excellence,
                and genuine love for the gaming community they've nurtured from day one.
              </p>
            </div>

            <div className="flex gap-8 mt-8 pt-8 border-t border-border">
              <div>
                <p className="text-lg font-black text-foreground">Sachin Meghani</p>
                <p className="text-muted-foreground text-sm">Founder & Operations Lead</p>
              </div>
              <div className="w-px bg-border" />
              <div>
                <p className="text-lg font-black text-foreground">Klara</p>
                <p className="text-muted-foreground text-sm">Co-Founder & Community Lead</p>
              </div>
            </div>
          </div>

          <div
            className={`bg-foreground text-background rounded-2xl p-8 reveal-right ${isVisible ? "visible" : ""}`}
            style={{ transitionDelay: "200ms" }}
          >
            <h4 className="text-xl font-black mb-8 tracking-wide">What Drives Us</h4>
            <ul className="space-y-5">
              {values.map((v, i) => (
                <li
                  key={v.title}
                  className="flex gap-4"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(16px)",
                    transition: "opacity 0.5s ease, transform 0.5s ease",
                    transitionDelay: isVisible ? `${i * 80 + 400}ms` : "0ms",
                  }}
                >
                  <div className="w-2 h-2 bg-background rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-sm">{v.title}</p>
                    <p className="text-background/70 text-sm mt-0.5">{v.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
