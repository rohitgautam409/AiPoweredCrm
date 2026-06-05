"use client"

import { StatCard } from "@/components/ui-custom/stat-card"
import { Users, CalendarCheck, Phone, CircleDollarSign } from "lucide-react"
import { DashboardCharts } from "@/components/dashboard/dashboard-charts"
import { DashboardLeadsTable } from "@/components/dashboard/dashboard-leads-table"
import { DashboardAIStats } from "@/components/dashboard/dashboard-ai-stats"
import { DashboardBottomRow } from "@/components/dashboard/dashboard-bottom"
import { DashboardPipeline } from "@/components/dashboard/dashboard-pipeline"
import { DashboardSMS } from "@/components/dashboard/dashboard-sms"
import { DashboardRecordings } from "@/components/dashboard/dashboard-recordings"
import { useUIStore } from "@/store/ui-store"

export default function DashboardPage() {
  const { timeFilter } = useUIStore()

  // Dynamic data based on filter
  const data = {
    month: { leads: 148, appts: 87, calls: 63, cpl: "$42" },
    week:  { leads: 38,  appts: 22, calls: 17, cpl: "$45" },
    today: { leads: 11,  appts: 7,  calls: 5,  cpl: "$39" },
  }

  const currentData = data[timeFilter]

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard
          title="Total leads"
          value={currentData.leads}
          icon={<Users size={24} />}
          iconBgColor="var(--pastel-blue-bg)"
          iconTextColor="var(--pastel-blue-txt)"
          change="+18% vs last month"
          trend="up"
        />
        <StatCard
          title="Appointments booked"
          value={currentData.appts}
          icon={<CalendarCheck size={24} />}
          iconBgColor="var(--pastel-purple-bg)"
          iconTextColor="var(--pastel-purple-txt)"
          change="+11% vs last month"
          trend="up"
        />
        <StatCard
          title="Inbound calls"
          value={currentData.calls}
          icon={<Phone size={24} />}
          iconBgColor="var(--pastel-green-bg)"
          iconTextColor="var(--pastel-green-txt)"
          change="+7% vs last month"
          trend="up"
        />
        <StatCard
          title="Cost per lead"
          value={currentData.cpl}
          icon={<CircleDollarSign size={24} />}
          iconBgColor="var(--pastel-yellow-bg)"
          iconTextColor="var(--pastel-yellow-txt)"
          change="-12% vs last month"
          trend="down"
        />
      </div>

      <DashboardCharts />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-8">
        <div className="xl:col-span-2">
          <DashboardLeadsTable />
        </div>
        <div className="xl:col-span-1">
          <DashboardAIStats />
        </div>
      </div>

      <DashboardBottomRow />
      
      <DashboardPipeline />
      
      <DashboardSMS />
      
      <DashboardRecordings />
    </div>
  )
}
