"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const links = [
  { href: "#availability", label: "Availability" },
  { href: "#games", label: "Games" },
  { href: "#events", label: "Events" },
  { href: "#pricing", label: "Pricing" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = links.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "color-mix(in oklch, var(--background) 95%, transparent)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid color-mix(in oklch, var(--border) 80%, transparent)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center gap-2"
            style={{ animation: "slideInLeft 0.6s cubic-bezier(0.16,1,0.3,1) forwards" }}
          >
            <Image
              src="/rivals.jpg"
              alt="Rivals Gaming Lounge"
              width={120}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </div>

          <div className="hidden md:flex gap-8 items-center">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium transition-colors duration-300"
                style={{
                  color: active === link.href.slice(1) ? "var(--foreground)" : "var(--muted-foreground)",
                  animation: `fadeIn 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 80 + 200}ms both`,
                }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-px bg-foreground rounded-full transition-all duration-300"
                  style={{ width: active === link.href.slice(1) ? "100%" : "0%" }}
                />
              </a>
            ))}
            <button
              className="gaming-button bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium text-sm shadow-lg"
              style={{ animation: "scaleIn 0.5s cubic-bezier(0.16,1,0.3,1) 500ms both" }}
            >
              Book Now
            </button>
          </div>

          <button
            className="md:hidden text-foreground transition-transform duration-200 active:scale-90"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div style={{ transition: "transform 0.3s ease, opacity 0.3s ease" }}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </div>
          </button>
        </div>

        <div
          className="md:hidden overflow-hidden transition-all duration-400"
          style={{
            maxHeight: isOpen ? "300px" : "0px",
            opacity: isOpen ? 1 : 0,
            transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease",
          }}
        >
          <div className="pb-4 pt-2 border-t border-border space-y-1">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2.5 px-2 text-foreground font-medium transition-colors duration-200 hover:text-muted-foreground rounded-lg hover:bg-secondary/50"
                style={{
                  transform: isOpen ? "translateX(0)" : "translateX(-16px)",
                  opacity: isOpen ? 1 : 0,
                  transition: `transform 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 60 + 100}ms, opacity 0.3s ease ${i * 60 + 100}ms`,
                }}
              >
                {link.label}
              </a>
            ))}
            <button
              className="w-full gaming-button bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium mt-2"
              style={{
                transform: isOpen ? "translateX(0)" : "translateX(-16px)",
                opacity: isOpen ? 1 : 0,
                transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1) 340ms, opacity 0.3s ease 340ms",
              }}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
