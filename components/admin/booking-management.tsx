"use client"

import { useState } from "react"
import { Check, X } from "lucide-react"

export function BookingManagement() {
  const [bookings] = useState([
    {
      id: "BK001",
      user: "Arjun K.",
      pc: "Setup #12",
      time: "14:00 - 16:00",
      amount: "₹399",
      status: "confirmed",
    },
    {
      id: "BK002",
      user: "Priya S.",
      pc: "Setup #28",
      time: "16:30 - 18:00",
      amount: "₹199",
      status: "pending",
    },
    {
      id: "BK003",
      user: "Dev T.",
      pc: "Setup #45",
      time: "18:00 - 20:00",
      amount: "₹399",
      status: "active",
    },
    {
      id: "BK004",
      user: "Ninja Pro",
      pc: "Setup #3",
      time: "20:00 - 22:00",
      amount: "₹399",
      status: "pending",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-400/20 text-green-400 border-green-400/30"
      case "pending":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
      case "active":
        return "bg-blue-400/20 text-blue-400 border-blue-400/30"
      default:
        return "bg-red-400/20 text-red-400 border-red-400/30"
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-xl font-bold text-foreground mb-6">Today's Bookings</h2>

      <div className="space-y-3">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-secondary/50 rounded-lg p-4 flex items-center justify-between">
            <div className="flex-1">
              <p className="font-semibold text-foreground">{booking.user}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {booking.pc} • {booking.time}
              </p>
            </div>

            <div className="text-right mr-4">
              <p className="font-bold text-primary">{booking.amount}</p>
              <span
                className={`inline-block text-xs px-3 py-1 rounded-full border mt-1 ${getStatusColor(booking.status)}`}
              >
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
            </div>

            <div className="flex gap-2">
              <button className="p-2 bg-green-400/20 text-green-400 rounded-lg hover:bg-green-400/30 transition">
                <Check size={18} />
              </button>
              <button className="p-2 bg-red-400/20 text-red-400 rounded-lg hover:bg-red-400/30 transition">
                <X size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 border border-primary text-primary py-2 rounded-lg hover:bg-primary/10 transition font-medium">
        View All Bookings
      </button>
    </div>
  )
}
