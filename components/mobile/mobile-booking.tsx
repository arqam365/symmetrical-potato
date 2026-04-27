"use client"

import { useState } from "react"
import { Clock, Zap } from "lucide-react"

export function MobileBooking() {
  const [selectedDate, setSelectedDate] = useState("today")
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [selectedSetup, setSelectedSetup] = useState<string | null>(null)

  const dates = ["today", "tomorrow", "next"]
  const slots = [
    { time: "10:00", available: 12 },
    { time: "12:00", available: 5 },
    { time: "14:00", available: 18 },
    { time: "16:00", available: 22 },
    { time: "18:00", available: 3 },
    { time: "20:00", available: 25 },
  ]

  const setups = [
    { id: "casual", name: "Casual Setup", price: 199, fps: "60fps", spec: "RTX 3060" },
    { id: "pro", name: "Pro Setup", price: 399, fps: "120fps+", spec: "RTX 4080" },
    { id: "elite", name: "Elite Setup", price: 599, fps: "240fps+", spec: "RTX 4090" },
  ]

  return (
    <div className="p-4 pb-32">
      <h2 className="text-2xl font-bold text-foreground mb-4">Book Your Session</h2>

      {/* Date Selection */}
      <div className="flex gap-2 mb-6">
        {dates.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`flex-1 py-3 px-3 rounded-lg border transition text-sm font-semibold ${
              selectedDate === date
                ? "bg-primary/20 border-primary text-primary"
                : "border-border text-foreground hover:border-primary/50"
            }`}
          >
            {date === "today" && "Today"}
            {date === "tomorrow" && "Tomorrow"}
            {date === "next" && "Next Day"}
          </button>
        ))}
      </div>

      {/* Time Slots */}
      <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
        <Clock size={16} /> Select Time
      </p>
      <div className="grid grid-cols-3 gap-2 mb-6">
        {slots.map((slot) => (
          <button
            key={slot.time}
            onClick={() => setSelectedSlot(slot.time)}
            className={`py-3 px-2 rounded-lg border transition text-sm font-medium ${
              selectedSlot === slot.time
                ? "bg-primary/20 border-primary text-primary"
                : "border-border text-foreground hover:border-primary/50"
            }`}
          >
            <div className="font-bold">{slot.time}</div>
            <div className="text-xs text-muted-foreground mt-1">{slot.available} left</div>
          </button>
        ))}
      </div>

      {/* Setup Selection */}
      <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
        <Zap size={16} /> Choose Setup
      </p>
      <div className="space-y-3 mb-6">
        {setups.map((setup) => (
          <button
            key={setup.id}
            onClick={() => setSelectedSetup(setup.id)}
            className={`w-full p-4 rounded-lg border transition text-left ${
              selectedSetup === setup.id ? "bg-primary/20 border-primary" : "border-border hover:border-primary/50"
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-bold text-foreground">{setup.name}</p>
                <p className="text-xs text-muted-foreground">{setup.spec}</p>
              </div>
              <span className="text-lg font-bold text-primary">₹{setup.price}/hr</span>
            </div>
            <p className="text-xs text-muted-foreground">Up to {setup.fps}</p>
          </button>
        ))}
      </div>

      {/* Duration */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-foreground mb-3">Duration</p>
        <div className="flex gap-2">
          {["1 Hour", "2 Hours", "3 Hours"].map((duration) => (
            <button
              key={duration}
              className="flex-1 py-3 px-3 rounded-lg border border-border text-foreground hover:border-primary/50 transition text-sm font-medium"
            >
              {duration}
            </button>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      {selectedSetup && selectedSlot && (
        <div className="bg-card border border-border rounded-lg p-4 mb-6">
          <p className="text-xs text-muted-foreground font-semibold uppercase mb-3">Order Summary</p>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Setup</span>
              <span className="text-foreground font-semibold">{setups.find((s) => s.id === selectedSetup)?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Time</span>
              <span className="text-foreground font-semibold">{selectedSlot}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration</span>
              <span className="text-foreground font-semibold">2 Hours</span>
            </div>
            <div className="border-t border-border pt-2 mt-2 flex justify-between">
              <span className="font-bold text-foreground">Total</span>
              <span className="text-xl font-bold text-primary">₹798</span>
            </div>
          </div>
        </div>
      )}

      {/* Book Button */}
      <button className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold hover:opacity-90 transition text-lg">
        Confirm Booking
      </button>
    </div>
  )
}
