import { AdminNav } from "@/components/admin/admin-nav"
import { DashboardStats } from "@/components/admin/dashboard-stats"
import { BookingManagement } from "@/components/admin/booking-management"
import { PCManagement } from "@/components/admin/pc-management"
import { RevenueChart } from "@/components/admin/revenue-chart"

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminNav />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome back, Cafe Owner</p>
          </div>

          <DashboardStats />
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <RevenueChart />
            <BookingManagement />
          </div>
          <div className="mt-8">
            <PCManagement />
          </div>
        </div>
      </main>
    </div>
  )
}
