"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Play, Pause } from "lucide-react"
import { mockRecordings } from "@/lib/mock-data"
import { useState } from "react"
import { toast } from "sonner"

export function DashboardRecordings() {
  const [playingId, setPlayingId] = useState<string | null>(null)

  const togglePlay = (id: string, name: string) => {
    if (playingId === id) {
      setPlayingId(null)
      toast.info("Playback paused.")
    } else {
      setPlayingId(id)
      toast.info(`Playing recording for ${name}...`)
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-pastel-green-bg text-pastel-green-txt'
      case 'neutral': return 'bg-pastel-yellow-bg text-pastel-yellow-txt'
      case 'negative': return 'bg-pastel-red-bg text-pastel-red-txt'
      default: return 'bg-secondary text-foreground'
    }
  }

  const heights = ['60%', '40%', '80%', '30%', '70%', '45%', '55%', '35%', '65%', '50%']

  return (
    <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-base font-semibold text-foreground">AI Call Recordings</h3>
          <p className="text-xs text-muted-foreground font-medium mt-1">Filtered to today — 7 total calls</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 px-3 text-xs bg-card border-border rounded-lg" onClick={() => toast.success("Downloads started")}>
          <Download size={14} className="mr-1.5" />
          Download all
        </Button>
      </div>

      <div className="flex flex-col gap-0">
        {mockRecordings.map((rec) => {
          const isPlaying = playingId === rec.id
          return (
            <div key={rec.id} className="flex flex-wrap items-center gap-4 p-4 border-b border-secondary last:border-0 hover:bg-secondary/50 transition-colors rounded-xl group cursor-pointer">
              <button 
                onClick={() => togglePlay(rec.id, rec.name)}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isPlaying 
                    ? 'bg-pastel-green-bg text-pastel-green-txt' 
                    : 'bg-pastel-purple-bg text-pastel-purple-txt hover:bg-pastel-accent hover:text-white hover:scale-105'
                }`}
              >
                {isPlaying ? <Pause size={16} className="fill-current" /> : <Play size={16} className="fill-current ml-0.5" />}
              </button>
              
              <div className="flex-1 min-w-[140px]">
                <div className="text-[14px] font-semibold text-foreground">{rec.name}</div>
                <div className="text-[12px] font-medium text-muted-foreground mt-1 truncate">
                  {rec.type} · {rec.duration} · {rec.time}
                </div>
              </div>

              <div className="hidden md:flex w-[90px] h-[28px] items-center gap-[3px]">
                {heights.map((h, i) => (
                  <div 
                    key={i} 
                    className={`flex-1 rounded-[3px] transition-all duration-300 ${
                      isPlaying ? 'bg-pastel-green-txt animate-pulse' : 'bg-border group-hover:bg-pastel-accent group-hover:opacity-70'
                    }`} 
                    style={{ height: h }} 
                  />
                ))}
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <Badge variant="outline" className={`border-0 font-semibold ${rec.type === 'Inbound' ? 'bg-pastel-purple-bg text-pastel-purple-txt' : 'bg-pastel-blue-bg text-pastel-blue-txt'}`}>
                  {rec.outcome}
                </Badge>
                <Badge variant="outline" className={`border-0 font-semibold ${getSentimentColor(rec.sentiment)}`}>
                  {rec.sentiment.charAt(0).toUpperCase() + rec.sentiment.slice(1)}
                </Badge>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
