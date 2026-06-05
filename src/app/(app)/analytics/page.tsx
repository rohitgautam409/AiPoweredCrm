"use client"

import { DashboardCharts } from "@/components/dashboard/dashboard-charts"
import { DashboardPipeline } from "@/components/dashboard/dashboard-pipeline"

export default function AnalyticsPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Executive Analytics</h2>
        <p className="text-muted-foreground mt-1">Deep dive into revenue pipeline and performance metrics.</p>
      </div>

      <DashboardCharts />
      
      <DashboardPipeline />
    </div>
  )
}
