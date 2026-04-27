"use client"

import { useState } from "react"
import { Bell, Lock, HelpCircle, LogOut, Edit2 } from "lucide-react"

export function MobileProfile() {
  const [user] = useState({
    name: "Arjun K.",
    email: "arjun@gmail.com",
    phone: "+91 9876543210",
    membershipsince: "Jan 2025",
  })

  const stats = [
    { label: "Total Sessions", value: "42" },
    { label: "Tournament Wins", value: "5" },
    { label: "Favorite Game", value: "Valorant" },
    { label: "Total Spent", value: "₹8,450" },
  ]

  const menuItems = [
    { icon: Bell, label: "Notifications" },
    { icon: Lock, label: "Privacy Settings" },
    { icon: HelpCircle, label: "Help & Support" },
    { icon: LogOut, label: "Logout" },
  ]

  return (
    <div className="p-4 pb-32">
      {/* Profile Card */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center text-2xl font-bold text-primary mb-3">
              AK
            </div>
            <p className="font-bold text-foreground text-lg">{user.name}</p>
            <p className="text-sm text-muted-foreground">Member since {user.membershipsince}</p>
          </div>
          <button className="p-2 bg-secondary/50 rounded-lg hover:bg-secondary transition">
            <Edit2 size={18} className="text-foreground" />
          </button>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-muted-foreground">{user.email}</p>
          <p className="text-muted-foreground">{user.phone}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Membership */}
      <div className="bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-lg p-4 mb-6">
        <p className="text-xs text-muted-foreground font-semibold uppercase mb-2">Current Plan</p>
        <p className="font-bold text-foreground text-lg">Pro Member</p>
        <p className="text-sm text-muted-foreground mt-1">₹999/month • Unlimited access</p>
        <button className="mt-3 text-sm text-primary font-semibold hover:opacity-80">Manage Subscription</button>
      </div>

      {/* Menu */}
      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition text-foreground"
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
