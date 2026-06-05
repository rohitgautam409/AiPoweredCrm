"use client"

import { DashboardSMS } from "@/components/dashboard/dashboard-sms"

export default function SMSLogPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out h-[calc(100vh-140px)]">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">SMS Operations Center</h2>
        <p className="text-muted-foreground mt-1">Manage all automated and manual SMS conversations.</p>
      </div>
      <DashboardSMS />
    </div>
  )
}
