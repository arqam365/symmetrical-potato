"use client"

import { useState } from "react"

export function RealtimeAvailability() {
  const [timeSlot, setTimeSlot] = useState("14:00")

  const availability = [
    { time: "10:00", available: 12, total: 25 },
    { time: "12:00", available: 5, total: 25 },
    { time: "14:00", available: 18, total: 25 },
    { time: "16:00", available: 22, total: 25 },
    { time: "18:00", available: 3, total: 25 },
    { time: "20:00", available: 25, total: 25 },
  ]

  return (
    <section id="availability" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Real-Time Seat Availability</h2>
          <p className="text-muted-foreground text-lg">Check availability instantly and book your preferred setup</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">Today's Schedule</h3>
            <div className="space-y-3">
              {availability.map((slot) => (
                <button
                  key={slot.time}
                  onClick={() => setTimeSlot(slot.time)}
                  className={`w-full text-left p-4 rounded-lg border transition ${
                    timeSlot === slot.time
                      ? "bg-primary/20 border-primary"
                      : "bg-secondary/50 border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-foreground">{slot.time}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${(slot.available / slot.total) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {slot.available}/{slot.total}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Pricing for {timeSlot}</h3>
            <div className="space-y-4">
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-foreground font-medium">Casual Gaming</span>
                  <span className="text-2xl font-bold text-primary">₹199/hr</span>
                </div>
                <p className="text-sm text-muted-foreground">Standard gaming PC with RTX 3060</p>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-foreground font-medium">Pro Setup</span>
                  <span className="text-2xl font-bold text-primary">₹399/hr</span>
                </div>
                <p className="text-sm text-muted-foreground">High-end RTX 4080 with 144Hz monitor</p>
              </div>

              <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition mt-6">
                Book This Slot
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
