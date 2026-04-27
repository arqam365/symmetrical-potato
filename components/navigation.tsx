"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 slide-in-left">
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
            <a
              href="#availability"
              className="text-foreground hover:text-muted-foreground transition text-sm font-medium duration-300 hover:scale-110"
            >
              Availability
            </a>
            <a
              href="#games"
              className="text-foreground hover:text-muted-foreground transition text-sm font-medium duration-300 hover:scale-110"
            >
              Games
            </a>
            <a
              href="#events"
              className="text-foreground hover:text-muted-foreground transition text-sm font-medium duration-300 hover:scale-110"
            >
              Events
            </a>
            <a
              href="#pricing"
              className="text-foreground hover:text-muted-foreground transition text-sm font-medium duration-300 hover:scale-110"
            >
              Pricing
            </a>
            <button className="gaming-button bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-80 transition font-medium shadow-lg hover:shadow-2xl">
              Book Now
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} className="text-foreground" /> : <Menu size={24} className="text-foreground" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border slide-in-right">
            <a
              href="#availability"
              className="block py-2 text-foreground hover:text-muted-foreground font-medium transition"
            >
              Availability
            </a>
            <a href="#games" className="block py-2 text-foreground hover:text-muted-foreground font-medium transition">
              Games
            </a>
            <a href="#events" className="block py-2 text-foreground hover:text-muted-foreground font-medium transition">
              Events
            </a>
            <a
              href="#pricing"
              className="block py-2 text-foreground hover:text-muted-foreground font-medium transition"
            >
              Pricing
            </a>
            <button className="w-full gaming-button bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-80 transition mt-4 font-medium">
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
