"use client"

import { DashboardBottomRow } from "@/components/dashboard/dashboard-bottom"

export default function CampaignsPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Meta Campaigns</h2>
        <p className="text-muted-foreground mt-1">Monitor ad spend, ROAS, and lead acquisition metrics.</p>
      </div>

      <DashboardBottomRow />
    </div>
  )
}
