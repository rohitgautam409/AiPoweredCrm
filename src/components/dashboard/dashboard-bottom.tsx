"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { mockAppointments, mockProblems } from "@/lib/mock-data"

export function DashboardBottomRow() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
      {/* Ad Spend & ROAS */}
      <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-foreground">Ad Spend & ROAS</h3>
            <p className="text-xs text-muted-foreground font-medium mt-1">Meta Campaign Overview</p>
          </div>
          <Badge variant="outline" className="bg-pastel-green-bg text-pastel-green-txt border-0 font-semibold">Active</Badge>
        </div>
        
        <div className="text-xs font-medium text-muted-foreground">Ad spend this month</div>
        <div className="text-[30px] font-bold tracking-tight text-foreground mt-1 mb-4">$6,216</div>
        
        <div className="mb-6">
          <div className="flex justify-between text-xs font-medium mb-2">
            <span className="text-muted-foreground">Budget utilized</span>
            <span className="font-semibold text-foreground">82%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-pastel-purple-txt rounded-full w-[82%] transition-all duration-1000" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-auto">
          <div className="bg-secondary rounded-xl p-3 text-center">
            <div className="text-[18px] font-bold text-pastel-green-txt">3.4×</div>
            <div className="text-[11px] font-medium text-muted-foreground mt-1">ROAS</div>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <div className="text-[18px] font-bold text-foreground">$420</div>
            <div className="text-[11px] font-medium text-muted-foreground mt-1">Avg job value</div>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <div className="text-[18px] font-bold text-pastel-blue-txt">2.1%</div>
            <div className="text-[11px] font-medium text-muted-foreground mt-1">Click Rate</div>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <div className="text-[18px] font-bold text-foreground">$4.20</div>
            <div className="text-[11px] font-medium text-muted-foreground mt-1">Cost / Click</div>
          </div>
        </div>
      </Card>

      {/* Appointments */}
      <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border flex flex-col">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-foreground">Upcoming Appointments</h3>
            <p className="text-xs text-muted-foreground font-medium mt-1">This week</p>
          </div>
          <Button variant="outline" size="sm" className="h-8 px-3 text-xs bg-card border-border rounded-lg">
            <Plus size={14} className="mr-1.5" />
            Add
          </Button>
        </div>
        <div className="flex flex-col gap-3 overflow-y-auto pr-1">
          {mockAppointments.map((appt) => (
            <div key={appt.id} className="flex items-center gap-3.5 p-3 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors cursor-pointer">
              <div className="bg-pastel-accent rounded-xl py-2 px-3 text-center shrink-0 min-w-[50px]">
                <div className="text-[18px] font-bold leading-none text-white">{appt.day}</div>
                <div className="text-[10px] font-medium text-white/90 uppercase tracking-wide mt-1">{appt.month}</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[14px] font-semibold text-foreground truncate">{appt.name}</div>
                <div className="text-[12px] font-medium text-muted-foreground mt-1 truncate">{appt.detail}</div>
              </div>
              <div className="text-[13px] font-semibold text-pastel-purple-txt shrink-0">
                {appt.time}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Top Problems */}
      <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border flex flex-col">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-foreground">Top Problem Types</h3>
          <p className="text-xs text-muted-foreground font-medium mt-1">Categorized from 148 leads</p>
        </div>
        <div className="flex flex-col gap-3 overflow-y-auto pr-1">
          {mockProblems.map((prob) => (
            <div key={prob.name} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary text-muted-foreground flex items-center justify-center shrink-0">
                {/* Simulated icon using a colored dot for simplicity, or we can use Lucide if we map icon names */}
                <div className="w-2.5 h-2.5 rounded-full bg-pastel-accent" />
              </div>
              <div className="text-[13px] font-medium text-foreground flex-1 truncate">{prob.name}</div>
              <div className="w-20">
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-pastel-accent rounded-full transition-all duration-1000" style={{ width: `${prob.pct}%` }} />
                </div>
              </div>
              <div className="text-[13px] font-semibold text-muted-foreground w-6 text-right">{prob.count}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
