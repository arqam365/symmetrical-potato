"use client"

import { useState } from "react"
import { Bell, Zap, Trophy, Award, ArrowRight } from "lucide-react"

export function MobileHome() {
  const [user] = useState({ name: "Arjun K.", credits: 2450, loyaltyPoints: 1250 })

  return (
    <div className="p-4 pb-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-6 pt-4">
        <div>
          <p className="text-muted-foreground text-sm">Welcome back</p>
          <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
        </div>
        <button className="p-2 bg-secondary/50 rounded-lg hover:bg-secondary transition relative">
          <Bell size={20} className="text-foreground" />
          <div className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
        </button>
      </div>

      {/* Wallet */}
      <div className="bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
        <p className="text-muted-foreground text-sm font-medium">Available Credits</p>
        <h2 className="text-3xl font-bold text-primary mt-2">₹{user.credits}</h2>
        <button className="mt-4 text-sm font-semibold text-primary hover:opacity-80">+ Add Credits</button>
      </div>

      {/* Quick Book */}
      <button className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold mb-6 flex items-center justify-center gap-2 hover:opacity-90 transition">
        <Zap size={20} />
        One-Tap Book Now
      </button>

      {/* Active Booking */}
      <div className="bg-card border border-border rounded-lg p-4 mb-6">
        <p className="text-xs text-muted-foreground font-semibold uppercase mb-2">Active Booking</p>
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="font-bold text-foreground">Setup #12</p>
            <p className="text-sm text-muted-foreground">14:00 - 16:00 Today</p>
          </div>
          <span className="bg-green-400/20 text-green-400 text-xs px-2 py-1 rounded-full font-semibold">Active</span>
        </div>
        <div className="bg-secondary/50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-muted-foreground">Time remaining: 45 minutes</span>
          </div>
        </div>
        <button className="w-full mt-3 border border-primary text-primary py-2 rounded-lg text-sm font-semibold hover:bg-primary/10 transition">
          Extend Session
        </button>
      </div>

      {/* Loyalty & Achievements */}
      <div className="space-y-3 mb-6">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <Award className="text-primary" size={20} />
            <div className="flex-1">
              <p className="font-semibold text-foreground text-sm">Loyalty Points</p>
              <p className="text-xl font-bold text-primary">{user.loyaltyPoints}</p>
            </div>
            <ArrowRight size={16} className="text-muted-foreground" />
          </div>
          <p className="text-xs text-muted-foreground">50 more points to unlock Premium status</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Trophy className="text-primary" size={20} />
            <div className="flex-1">
              <p className="font-semibold text-foreground text-sm">Achievements Unlocked</p>
              <p className="text-lg font-bold text-primary">8/15</p>
            </div>
            <ArrowRight size={16} className="text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-foreground">Upcoming Events</h3>
          <a href="#" className="text-sm text-primary hover:opacity-80">
            See All
          </a>
        </div>

        <div className="space-y-3">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <p className="font-bold text-foreground">Friday Night Valorant</p>
              <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full font-semibold">2 Days</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Entry: ₹500 • Prize: ₹10,000</p>
            <button className="w-full text-sm border border-primary text-primary py-2 rounded-lg hover:bg-primary/10 transition font-semibold">
              Register
            </button>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <p className="font-bold text-foreground">CS:GO Championship</p>
              <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full font-semibold">9 Days</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Entry: ₹1000 • Prize: ₹50,000</p>
            <button className="w-full text-sm border border-primary text-primary py-2 rounded-lg hover:bg-primary/10 transition font-semibold">
              Register
            </button>
          </div>
        </div>
      </div>

      {/* Referral */}
      <div className="bg-gradient-to-br from-secondary/50 to-secondary/20 border border-border rounded-lg p-4 mb-6">
        <p className="font-bold text-foreground mb-2">Invite Friends & Earn</p>
        <p className="text-xs text-muted-foreground mb-3">Get ₹100 credits for each friend who joins</p>
        <button className="w-full bg-primary/20 text-primary py-2 rounded-lg text-sm font-semibold hover:bg-primary/30 transition">
          Share Referral Code
        </button>
      </div>
    </div>
  )
}
