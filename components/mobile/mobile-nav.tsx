"use client"

import { useState } from "react"
import { Home, Calendar, Trophy, User, Wallet } from "lucide-react"

export function MobileNav() {
  const [active, setActive] = useState("home")

  const tabs = [
    { id: "home", icon: Home, label: "Home" },
    { id: "booking", icon: Calendar, label: "Book" },
    { id: "tournaments", icon: Trophy, label: "Events" },
    { id: "wallet", icon: Wallet, label: "Wallet" },
    { id: "profile", icon: User, label: "Profile" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-card border-t border-border">
      <div className="flex justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex-1 py-3 flex flex-col items-center gap-1 transition ${
                active === tab.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={24} />
              <span className="text-xs font-semibold">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
