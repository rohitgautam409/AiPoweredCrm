"use client"

import { DashboardRecordings } from "@/components/dashboard/dashboard-recordings"
import { DashboardAIStats } from "@/components/dashboard/dashboard-ai-stats"

export default function InboundAIPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Inbound AI Receptionist</h2>
        <p className="text-muted-foreground mt-1">Track inbound call handling, routing, and automated booking.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2">
          <DashboardRecordings />
        </div>
        <div className="xl:col-span-1">
          <DashboardAIStats />
        </div>
      </div>
    </div>
  )
}
