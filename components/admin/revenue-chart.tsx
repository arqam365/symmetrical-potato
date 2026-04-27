"use client"

export function RevenueChart() {
  const chartData = [
    { day: "Mon", revenue: 18 },
    { day: "Tue", revenue: 22 },
    { day: "Wed", revenue: 19 },
    { day: "Thu", revenue: 25 },
    { day: "Fri", revenue: 31 },
    { day: "Sat", revenue: 38 },
    { day: "Sun", revenue: 29 },
  ]

  const maxRevenue = Math.max(...chartData.map((d) => d.revenue))

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-xl font-bold text-foreground mb-6">Weekly Revenue</h2>

      <div className="space-y-4">
        {chartData.map((item) => (
          <div key={item.day}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">{item.day}</span>
              <span className="text-sm font-bold text-primary">₹{item.revenue}k</span>
            </div>
            <div className="w-full h-8 bg-secondary/50 rounded-lg overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary/70 transition-all"
                style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg">
        <p className="text-sm text-muted-foreground">Weekly Revenue</p>
        <p className="text-2xl font-bold text-primary mt-2">₹182k</p>
        <p className="text-xs text-muted-foreground mt-2">↑ 15% compared to last week</p>
      </div>
    </div>
  )
}
