"use client"

import { useState } from "react"
import { Zap } from "lucide-react"

export function PCManagement() {
  const [pcs] = useState([
    {
      id: 1,
      name: "Setup #1",
      specs: "RTX 4090, i9-13900KS",
      status: "active",
      utilization: 95,
      earnings: "₹2,450",
    },
    {
      id: 2,
      name: "Setup #2",
      specs: "RTX 4080, i9-13900K",
      status: "active",
      utilization: 78,
      earnings: "₹1,950",
    },
    {
      id: 3,
      name: "Setup #3",
      specs: "RTX 4070, i7-13700K",
      status: "maintenance",
      utilization: 0,
      earnings: "₹0",
    },
    {
      id: 4,
      name: "Setup #4",
      specs: "RTX 3080, i7-12700K",
      status: "active",
      utilization: 65,
      earnings: "₹1,625",
    },
    {
      id: 5,
      name: "Setup #5",
      specs: "RTX 3060, i7-10700K",
      status: "active",
      utilization: 45,
      earnings: "₹1,125",
    },
    {
      id: 6,
      name: "Setup #6",
      specs: "PS5 / Xbox Series X",
      status: "active",
      utilization: 88,
      earnings: "₹2,200",
    },
  ])

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-xl font-bold text-foreground mb-6">PC Setup Performance</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Setup</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Specifications</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
              <th className="text-right py-3 px-4 font-semibold text-foreground">Utilization</th>
              <th className="text-right py-3 px-4 font-semibold text-foreground">Today's Earnings</th>
            </tr>
          </thead>
          <tbody>
            {pcs.map((pc) => (
              <tr key={pc.id} className="border-b border-border hover:bg-secondary/50 transition">
                <td className="py-4 px-4 font-medium text-foreground">{pc.name}</td>
                <td className="py-4 px-4 text-muted-foreground text-xs">{pc.specs}</td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${
                      pc.status === "active"
                        ? "bg-green-400/20 text-green-400 border-green-400/30"
                        : "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
                    }`}
                  >
                    <Zap size={14} />
                    {pc.status.charAt(0).toUpperCase() + pc.status.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary transition-all" style={{ width: `${pc.utilization}%` }} />
                    </div>
                    <span className="text-foreground font-medium">{pc.utilization}%</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right font-bold text-primary">{pc.earnings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="mt-6 border border-primary text-primary px-6 py-2 rounded-lg hover:bg-primary/10 transition font-medium">
        + Add New Setup
      </button>
    </div>
  )
}
