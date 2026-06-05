"use client"

import { useUIStore } from "@/store/ui-store"
import { Menu, Download, Plus, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useEffect, useState } from "react"

export function TopNav() {
  const { toggleSidebar, timeFilter, setTimeFilter } = useUIStore()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), [])

  const handleExport = () => {
    toast.info("Packaging data into CSV format...")
    setTimeout(() => {
      toast.success("Export ready! Check your downloads folder.")
    }, 1500)
  }

  const handleAddLead = () => {
    toast.success("Add lead dialog opened")
    // This will connect to a dialog state later
  }

  const handleTimeFilter = (val: string | null) => {
    setTimeFilter(val as any)
    const textVal = val === 'month' ? 'This month' : val === 'week' ? 'This week' : 'Today'
    toast.info(`Dashboard updated to reflect data for: ${textVal}`)
  }

  return (
    <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2.5 rounded-xl border border-border bg-card text-foreground hover:bg-secondary transition-colors"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-[26px] font-bold text-foreground tracking-tight leading-tight">
            Business dashboard
          </h1>
          <div className="text-[14px] text-muted-foreground font-medium mt-1">
            June 2026 · Dallas, TX
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 bg-pastel-green-bg border border-green-500/10 text-pastel-green-txt px-4 py-2 rounded-full text-xs font-semibold shrink-0">
          <div className="w-2 h-2 rounded-full bg-pastel-green-txt animate-pulse" />
          Live data
        </div>

        <Select value={timeFilter} onValueChange={handleTimeFilter}>
          <SelectTrigger className="w-[140px] rounded-full h-9 text-xs font-medium bg-card border-border">
            <SelectValue placeholder="Select time" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="month">This month</SelectItem>
            <SelectItem value="week">This week</SelectItem>
            <SelectItem value="today">Today</SelectItem>
          </SelectContent>
        </Select>

        {mounted && (
          <Button
            variant="outline"
            size="icon"
            className="rounded-full h-9 w-9 bg-card border-border"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </Button>
        )}

        <Button
          variant="outline"
          className="h-9 px-4 rounded-xl text-[13px] font-semibold bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
          onClick={handleExport}
        >
          <Download size={16} className="mr-2" />
          Export
        </Button>

        <Button
          className="h-9 px-4 rounded-xl text-[13px] font-semibold bg-brand-primary hover:bg-brand-primary/90 text-primary-foreground shadow-[0_4px_14px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-px"
          onClick={handleAddLead}
        >
          <Plus size={16} className="mr-2" />
          Add lead
        </Button>
      </div>
    </div>
  )
}
