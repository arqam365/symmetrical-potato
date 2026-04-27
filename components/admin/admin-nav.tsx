"use client"

import { useState } from "react"
import { Menu, X, LayoutDashboard, Calendar, Cpu, TrendingUp, Trophy, Users, Settings, LogOut } from "lucide-react"

export function AdminNav() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
    { icon: Calendar, label: "Bookings", href: "/admin/bookings" },
    { icon: Cpu, label: "PC Management", href: "/admin/pcs" },
    { icon: Trophy, label: "Events", href: "/admin/events" },
    { icon: Users, label: "Members", href: "/admin/members" },
    { icon: TrendingUp, label: "Revenue", href: "/admin/revenue" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ]

  return (
    <>
      <aside
        className={`fixed md:relative md:flex flex-col w-64 bg-card border-r border-border transition-all duration-300 ${
          isOpen ? "left-0" : "-left-64 md:left-0"
        } h-screen z-40`}
      >
        <div className="p-6 border-b border-border flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg">
            R
          </div>
          <span className="font-bold text-foreground">RIVALS ADMIN</span>
        </div>

        <nav className="flex-1 overflow-auto p-4 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-secondary/50 transition text-sm font-medium"
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-secondary/50 transition text-sm font-medium w-full">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed md:hidden bottom-4 right-4 bg-primary text-primary-foreground p-3 rounded-lg z-50"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && <div className="fixed inset-0 bg-black/50 md:hidden z-30" onClick={() => setIsOpen(false)} />}
    </>
  )
}
