"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockSMSLog, mockSMSConversation } from "@/lib/mock-data"

export function DashboardSMS() {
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
      {/* SMS Log Table */}
      <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border h-full flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-base font-semibold text-foreground">Automated SMS Log</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <div className="w-2.5 h-2.5 rounded-full bg-pastel-accent" />
              AI Sent
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <div className="w-2.5 h-2.5 rounded-full bg-pastel-green-txt" />
              Replied
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr>
                <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Lead Name</th>
                <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Sent At</th>
                <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Message Preview</th>
                <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Client Reply</th>
                <th className="py-3 px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockSMSLog.map((log) => (
                <tr key={log.id} className="hover:bg-secondary/50 transition-colors border-b border-secondary last:border-0">
                  <td className="py-3.5 px-4 text-[13px] font-semibold text-foreground whitespace-nowrap">{log.lead}</td>
                  <td className="py-3.5 px-4 text-[12px] font-medium text-muted-foreground whitespace-nowrap">{log.sent}</td>
                  <td className="py-3.5 px-4 text-[12px] font-medium text-muted-foreground max-w-[160px] truncate">{log.preview}</td>
                  <td className={`py-3.5 px-4 text-[12px] font-semibold whitespace-nowrap \${log.reply === '—' ? 'text-muted-foreground' : 'text-pastel-green-txt'}`}>
                    {log.reply}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <Badge variant="outline" className={`border-0 font-semibold ${getStatusColor(log.status)}`}>
                      {getStatusLabel(log.status)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Live Conversation */}
      <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border h-full flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-base font-semibold text-foreground">Live Conversation</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-pastel-green-txt" />
            <span className="text-[13px] font-semibold text-foreground">James Carter</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 h-[300px] overflow-y-auto pr-1">
          {mockSMSConversation.map((msg) => {
            if (msg.type === 'meta') {
              return (
                <div key={msg.id} className="text-[11px] font-medium text-muted-foreground text-center my-2">
                  {msg.text}
                </div>
              )
            }
            
            const isAI = msg.type === 'ai'
            
            return (
              <div 
                key={msg.id} 
                className={`max-w-[80%] p-3.5 text-[13px] leading-relaxed font-medium ${
                  isAI 
                    ? 'bg-pastel-purple-bg text-pastel-purple-txt self-end rounded-2xl rounded-br-sm' 
                    : 'bg-secondary text-foreground self-start rounded-2xl rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
