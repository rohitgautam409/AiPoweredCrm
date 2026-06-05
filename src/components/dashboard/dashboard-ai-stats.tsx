"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { mockActivity } from "@/lib/mock-data"
import { toast } from "sonner"
import { useState } from "react"

export function DashboardAIStats() {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [stats, setStats] = useState({
    outbound: 34,
    inbound: 29,
    connectRate: 79,
  })

  const handleRefresh = () => {
    setIsRefreshing(true)
    toast.info("Refreshing AI activity logs...")
    setTimeout(() => {
      setStats({
        outbound: stats.outbound + Math.floor(Math.random() * 3),
        inbound: stats.inbound + Math.floor(Math.random() * 2),
        connectRate: 75 + Math.floor(Math.random() * 8),
      })
      setIsRefreshing(false)
      toast.success("AI Activity successfully updated.")
    }, 800)
  }

  return (
    <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border h-full flex flex-col">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-foreground">AI Voice Activity</h3>
          <p className="text-xs text-muted-foreground font-medium mt-1">Today</p>
        </div>
        <Button 
          variant="default" 
          size="sm" 
          onClick={handleRefresh} 
          disabled={isRefreshing}
          className="h-8 px-3 text-xs bg-brand-primary hover:bg-brand-primary/90 rounded-lg"
        >
          <RefreshCw size={14} className={`mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-secondary rounded-xl p-4 text-center">
          <div className="text-[22px] font-bold text-pastel-purple-txt">{stats.outbound}</div>
          <div className="text-[11px] text-muted-foreground font-medium mt-1">Outbound calls</div>
        </div>
        <div className="bg-secondary rounded-xl p-4 text-center">
          <div className="text-[22px] font-bold text-pastel-purple-txt">{stats.inbound}</div>
          <div className="text-[11px] text-muted-foreground font-medium mt-1">Inbound answered</div>
        </div>
        <div className="bg-secondary rounded-xl p-4 text-center">
          <div className="text-[22px] font-bold text-pastel-purple-txt">2m 14s</div>
          <div className="text-[11px] text-muted-foreground font-medium mt-1">Avg duration</div>
        </div>
        <div className="bg-secondary rounded-xl p-4 text-center">
          <div className="text-[22px] font-bold text-pastel-purple-txt">{stats.connectRate}%</div>
          <div className="text-[11px] text-muted-foreground font-medium mt-1">Connect rate</div>
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-6">
        <div>
          <div className="flex justify-between text-[13px] mb-2">
            <span className="text-muted-foreground font-medium">Booking conversion</span>
            <span className="font-semibold text-foreground">74%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-pastel-accent rounded-full w-[74%] transition-all duration-1000" />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[13px] mb-2">
            <span className="text-muted-foreground font-medium">Call-to-appt rate</span>
            <span className="font-semibold text-foreground">61%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-pastel-cyan-txt rounded-full w-[61%] transition-all duration-1000" />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[13px] mb-2">
            <span className="text-muted-foreground font-medium">Avg response time</span>
            <span className="font-semibold text-pastel-green-txt">&lt; 12 sec</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-pastel-green-txt rounded-full w-[95%] transition-all duration-1000" />
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <h4 className="text-[13px] text-muted-foreground font-semibold mb-3">Recent timeline</h4>
        <div className="flex flex-col gap-3 max-h-[260px] overflow-y-auto pr-1">
          {mockActivity.map((act) => {
            const initials = act.name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase()
            return (
              <div 
                key={act.id} 
                className="flex items-start gap-3 p-3.5 bg-secondary rounded-xl border-l-4"
                style={{ borderLeftColor: act.color }}
              >
                <div 
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[13px] font-bold text-white shrink-0"
                  style={{ backgroundColor: act.color }}
                >
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-foreground">{act.name}</div>
                  <div className="text-[12px] text-muted-foreground font-medium mt-1 truncate">{act.desc}</div>
                </div>
                <div className="text-[11px] text-muted-foreground font-medium shrink-0 pt-0.5">
                  {act.time}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
