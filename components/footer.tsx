"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Footer() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <footer ref={ref as React.RefObject<HTMLElement>} className="relative bg-foreground text-background overflow-hidden">
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none opacity-5"
        style={{ background: "radial-gradient(circle, var(--background), transparent)", filter: "blur(60px)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className={`reveal ${isVisible ? "visible" : ""}`}>
            <img src="/rivals.jpg" alt="Rivals Gaming Lounge" className="h-10 object-contain mb-5" />
            <p className="text-background/70 text-sm leading-relaxed">
              Jhansi's premier gaming destination. Where competitive spirits meet, tournaments ignite, and gamers thrive.
            </p>
          </div>

          <div className={`reveal ${isVisible ? "visible" : ""}`} style={{ transitionDelay: "100ms" }}>
            <h4 className="font-black text-lg mb-5 pb-2 border-b border-background/20">Location & Hours</h4>
            <div className="space-y-3 text-sm text-background/70">
              <div>
                <p className="font-semibold text-background mb-1">Address</p>
                <p className="leading-relaxed">Near Allahabad Bank Chauraha,<br />Below Grandslam Gym & Manali Cafe,<br />Jhansi</p>
              </div>
              <div>
                <p className="font-semibold text-background mb-1">Operating Hours</p>
                <p>10:00 AM – 11:00 PM</p>
                <p className="text-background/50 text-xs mt-0.5">Open Daily</p>
              </div>
            </div>
          </div>

          <div className={`reveal ${isVisible ? "visible" : ""}`} style={{ transitionDelay: "200ms" }}>
            <h4 className="font-black text-lg mb-5 pb-2 border-b border-background/20">Get In Touch</h4>
            <div className="space-y-3 text-sm text-background/70">
              <div>
                <p className="font-semibold text-background mb-2">Founders</p>
                <p>Klara: <a href="tel:9235607072" className="text-background font-semibold hover:underline transition">92356 07072</a></p>
                <p className="mt-1">Sachin: <a href="tel:9889425001" className="text-background font-semibold hover:underline transition">98894 25001</a></p>
              </div>
              <div>
                <p className="font-semibold text-background mb-1">Follow Us</p>
                <p>Instagram: <a href="https://instagram.com/rivalsjhansi" target="_blank" rel="noopener noreferrer" className="text-background hover:underline transition">@rivalsjhansi</a></p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mb-8" />

        <div className={`grid md:grid-cols-2 gap-8 items-center reveal ${isVisible ? "visible" : ""}`} style={{ transitionDelay: "300ms" }}>
          <div>
            <h5 className="font-bold mb-2">Stay Updated</h5>
            <p className="text-background/60 text-sm mb-3">Get exclusive offers and gaming updates</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-background/10 border border-background/20 rounded-lg text-background placeholder:text-background/40 px-4 py-2 text-sm focus:outline-none focus:border-background/50 transition-colors"
              />
              <button className="gaming-button bg-background text-foreground px-5 py-2 font-bold rounded-lg hover:bg-background/90 transition text-sm">
                Join
              </button>
            </div>
          </div>

          <div className="text-center md:text-right text-background/40 text-xs space-y-1">
            <p>&copy; 2025 Rivals Gaming Lounge. All rights reserved.</p>
            <p>Crafted for competitive gamers · Powered by Jhansi gaming culture</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
