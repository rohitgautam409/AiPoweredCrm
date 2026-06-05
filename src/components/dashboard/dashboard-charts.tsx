"use client"

import { Card } from "@/components/ui/card"
import { mockChartData, mockSourceDonutData } from "@/lib/mock-data"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell, Pie, PieChart } from "recharts"

export function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
      {/* Bar Chart */}
      <Card className="p-6 lg:col-span-2 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-semibold text-foreground">Daily leads — last 14 days</h3>
            <p className="text-xs text-muted-foreground font-medium mt-1">Form fills vs direct calls</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <div className="w-2.5 h-2.5 rounded-full bg-pastel-accent" />
              Form
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <div className="w-2.5 h-2.5 rounded-full bg-pastel-cyan-bg border-2 border-pastel-cyan-txt" />
              Call
            </div>
          </div>
        </div>
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: 'var(--foreground)' }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: 'var(--foreground)' }}
              />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', padding: '12px', fontSize: '12px' }}
              />
              <Bar dataKey="form" stackId="a" fill="var(--pastel-accent)" radius={[0, 0, 4, 4]} />
              <Bar dataKey="call" stackId="a" fill="var(--pastel-cyan-bg)" stroke="var(--pastel-cyan-txt)" strokeWidth={1.5} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Donut Chart */}
      <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border flex flex-col">
        <div className="mb-6">
          <h3 className="text-base font-semibold text-foreground">Lead source split</h3>
          <p className="text-xs text-muted-foreground font-medium mt-1">June 2026</p>
        </div>
        <div className="flex flex-col items-center gap-5 flex-1 justify-center">
          <div className="relative w-[170px] h-[170px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockSourceDonutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {mockSourceDonutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', padding: '12px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[26px] font-bold tracking-tight text-foreground">160</span>
              <span className="text-[11px] font-medium text-muted-foreground">total</span>
            </div>
          </div>
          <div className="w-full space-y-2">
            {mockSourceDonutData.map((s) => (
              <div key={s.name} className="flex items-center justify-between py-2 border-b border-secondary last:border-0">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-muted-foreground">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.fill }} />
                  {s.name}
                </div>
                <div className="text-[14px] font-semibold text-foreground">{s.value}</div>
              </div>
            ))}
          </div>
          <div className="w-full bg-secondary rounded-xl p-3 text-center mt-2">
            <div className="text-[22px] font-bold text-pastel-purple-txt">58.8%</div>
            <div className="text-[11px] font-medium text-muted-foreground mt-0.5">Overall Booking Rate</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
