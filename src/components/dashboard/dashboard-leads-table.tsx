"use client"

import { Card } from "@/components/ui/card"
import { mockLeads } from "@/lib/mock-data"
import { Search, ClipboardList, PhoneCall, Bot } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

export function DashboardLeadsTable() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'booked': return 'bg-pastel-green-bg text-pastel-green-txt'
      case 'pending': return 'bg-pastel-yellow-bg text-pastel-yellow-txt'
      case 'missed': return 'bg-pastel-red-bg text-pastel-red-txt'
      case 'ai-called': return 'bg-pastel-purple-bg text-pastel-purple-txt'
      default: return 'bg-secondary text-foreground'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'ai-called': return 'AI Called'
      default: return status.charAt(0).toUpperCase() + status.slice(1)
    }
  }

  const filteredLeads = mockLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(search.toLowerCase()) || lead.problem.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-base font-semibold text-foreground">All leads</h3>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-[180px] rounded-full bg-card border border-border pl-9 pr-4 text-[13px] text-foreground focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-pastel-purple-bg transition-all"
            />
          </div>
          <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val || "all")}>
            <SelectTrigger className="h-9 rounded-full bg-card border-border text-[13px] w-[130px]">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="booked">Booked</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="missed">Missed</SelectItem>
              <SelectItem value="ai-called">AI Called</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Lead Info</th>
              <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Source</th>
              <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Problem Type</th>
              <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Time</th>
              <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">AI Action</th>
              <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-secondary/50 transition-colors border-b border-secondary last:border-0 cursor-pointer group">
                <td className="py-3.5 px-4 align-middle">
                  <div className="text-[14px] font-semibold text-foreground group-hover:text-brand-primary transition-colors">{lead.name}</div>
                  <div className="text-[11px] font-medium text-muted-foreground mt-1">{lead.phone}</div>
                </td>
                <td className="py-3.5 px-4 align-middle">
                  <Badge variant="outline" className={`border-0 font-semibold gap-1.5 ${lead.source === 'form' ? 'bg-pastel-blue-bg text-pastel-blue-txt' : 'bg-pastel-cyan-bg text-pastel-cyan-txt'}`}>
                    {lead.source === 'form' ? <ClipboardList size={12} /> : <PhoneCall size={12} />}
                    {lead.source === 'form' ? 'Form' : 'Call'}
                  </Badge>
                </td>
                <td className="py-3.5 px-4 align-middle text-[13px] font-medium text-foreground">{lead.problem}</td>
                <td className="py-3.5 px-4 align-middle text-[12px] font-medium text-muted-foreground whitespace-nowrap">{lead.time}</td>
                <td className="py-3.5 px-4 align-middle">
                  <div className="flex items-center gap-2">
                    <Bot size={14} className="text-pastel-purple-txt" />
                    <span className="text-[12px] font-semibold">{lead.aiAction}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 align-middle">
                  <Badge variant="outline" className={`border-0 font-semibold ${getStatusColor(lead.status)}`}>
                    {getStatusLabel(lead.status)}
                  </Badge>
                </td>
              </tr>
            ))}
            {filteredLeads.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-muted-foreground text-sm">
                  No leads found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
