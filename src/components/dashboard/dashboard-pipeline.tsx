"use client"

import { Card } from "@/components/ui/card"

export function DashboardPipeline() {
  return (
    <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border mb-8 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-base font-semibold text-foreground">Revenue Pipeline</h3>
          <p className="text-xs text-muted-foreground font-medium mt-1">87 leads in active pipeline · Est. $36,540 total revenue</p>
        </div>
        <div className="flex items-center gap-2.5 bg-secondary px-4 py-2 rounded-full">
          <span className="text-xs text-muted-foreground font-medium">Pipeline Conv. (New → Closed)</span>
          <span className="text-[14px] font-bold text-pastel-purple-txt">29%</span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-2 mb-6">
        <div className="flex-1 bg-secondary rounded-xl md:rounded-r-none relative p-4 text-center md:after:content-[''] md:after:absolute md:after:-right-3 md:after:top-1/2 md:after:-translate-y-1/2 md:after:border-t-[20px] md:after:border-b-[20px] md:after:border-l-[12px] md:after:border-transparent md:after:border-l-secondary md:after:z-10 transition-colors hover:bg-secondary/80 hover:after:border-l-secondary/80">
          <div className="text-[26px] font-bold tracking-tight text-pastel-purple-txt">148</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Total Leads</div>
        </div>
        
        <div className="flex-1 bg-secondary rounded-xl md:rounded-none relative p-4 text-center md:pl-6 md:after:content-[''] md:after:absolute md:after:-right-3 md:after:top-1/2 md:after:-translate-y-1/2 md:after:border-t-[20px] md:after:border-b-[20px] md:after:border-l-[12px] md:after:border-transparent md:after:border-l-secondary md:after:z-10 transition-colors hover:bg-secondary/80 hover:after:border-l-secondary/80">
          <div className="text-[26px] font-bold tracking-tight text-pastel-purple-txt">112</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">AI Contacted</div>
          <div className="text-[11px] font-semibold text-pastel-green-txt mt-0.5">75.7%</div>
        </div>

        <div className="flex-1 bg-secondary rounded-xl md:rounded-none relative p-4 text-center md:pl-6 md:after:content-[''] md:after:absolute md:after:-right-3 md:after:top-1/2 md:after:-translate-y-1/2 md:after:border-t-[20px] md:after:border-b-[20px] md:after:border-l-[12px] md:after:border-transparent md:after:border-l-secondary md:after:z-10 transition-colors hover:bg-secondary/80 hover:after:border-l-secondary/80">
          <div className="text-[26px] font-bold tracking-tight text-pastel-purple-txt">87</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Qualified</div>
          <div className="text-[11px] font-semibold text-pastel-green-txt mt-0.5">58.8%</div>
        </div>

        <div className="flex-1 bg-secondary rounded-xl md:rounded-none relative p-4 text-center md:pl-6 md:after:content-[''] md:after:absolute md:after:-right-3 md:after:top-1/2 md:after:-translate-y-1/2 md:after:border-t-[20px] md:after:border-b-[20px] md:after:border-l-[12px] md:after:border-transparent md:after:border-l-secondary md:after:z-10 transition-colors hover:bg-secondary/80 hover:after:border-l-secondary/80">
          <div className="text-[26px] font-bold tracking-tight text-pastel-purple-txt">71</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Booked</div>
          <div className="text-[11px] font-semibold text-pastel-green-txt mt-0.5">47.9%</div>
        </div>

        <div className="flex-1 bg-secondary rounded-xl md:rounded-l-none relative p-4 text-center md:pl-6 transition-colors hover:bg-secondary/80">
          <div className="text-[26px] font-bold tracking-tight text-pastel-purple-txt">43</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Closed Jobs</div>
          <div className="text-[11px] font-semibold text-pastel-green-txt mt-0.5">29.0%</div>
        </div>
      </div>

      <div className="mb-6">
        <div className="h-3 bg-secondary rounded-full overflow-hidden">
          <div className="h-full bg-pastel-accent rounded-full w-[29%] transition-all duration-1000" />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 lg:gap-10">
        <div>
          <div className="text-[20px] font-bold text-pastel-purple-txt">$18,060</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Est. from booked status</div>
        </div>
        <div>
          <div className="text-[20px] font-bold text-pastel-green-txt">$18,480</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Actual closed this month</div>
        </div>
        <div>
          <div className="text-[20px] font-bold text-foreground">$420</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Average job value</div>
        </div>
        <div>
          <div className="text-[20px] font-bold text-foreground">16 days</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-1">Average close time</div>
        </div>
      </div>
    </Card>
  )
}
