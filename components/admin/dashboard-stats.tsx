import { TrendingUp, Users, Zap, Trophy } from "lucide-react"

export function DashboardStats() {
  const stats = [
    {
      label: "Today's Revenue",
      value: "₹24,500",
      change: "+12% from yesterday",
      icon: TrendingUp,
      color: "text-primary",
    },
    {
      label: "Active Bookings",
      value: "18",
      change: "5 pending confirmation",
      icon: Users,
      color: "text-blue-400",
    },
    {
      label: "PCs In Use",
      value: "42/50",
      change: "84% utilization rate",
      icon: Zap,
      color: "text-green-400",
    },
    {
      label: "Tournament Signups",
      value: "124",
      change: "Next event on Friday",
      icon: Trophy,
      color: "text-purple-400",
    },
  ]

  return (
    <div className="grid md:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
              </div>
              <Icon className={`${stat.color} opacity-50`} size={24} />
            </div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </div>
        )
      })}
    </div>
  )
}
