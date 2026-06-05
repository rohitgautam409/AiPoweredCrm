"use client"

import { DashboardLeadsTable } from "@/components/dashboard/dashboard-leads-table"

export default function LeadsPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out h-[calc(100vh-140px)]">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Enterprise Leads Directory</h2>
        <p className="text-muted-foreground mt-1">Manage and track all incoming leads across all pipelines.</p>
      </div>
      <DashboardLeadsTable />
    </div>
  )
}
