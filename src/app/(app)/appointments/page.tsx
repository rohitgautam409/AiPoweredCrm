"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Calendar as CalendarIcon, Clock, MapPin, User } from "lucide-react"
import { mockAppointments } from "@/lib/mock-data"
import { Calendar } from "@/components/ui/calendar"
import { useState } from "react"

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 5, 24))

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Dispatch Calendar</h2>
          <p className="text-muted-foreground mt-1">Manage technician schedules and upcoming appointments.</p>
        </div>
        <Button className="bg-brand-primary text-primary-foreground hover:bg-brand-primary/90">
          <Plus size={16} className="mr-2" />
          Schedule
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] border-border lg:col-span-1 h-fit">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md mx-auto"
          />
        </Card>

        <div className="lg:col-span-2 flex flex-col gap-4">
          {mockAppointments.map((appt) => (
            <Card key={appt.id} className="p-5 rounded-[24px] shadow-sm border-border hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                <div className="bg-pastel-purple-bg rounded-2xl py-3 px-4 text-center shrink-0 min-w-[70px]">
                  <div className="text-[22px] font-bold leading-none text-pastel-purple-txt">{appt.day}</div>
                  <div className="text-[11px] font-bold text-pastel-purple-txt uppercase tracking-wide mt-1">{appt.month}</div>
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-semibold text-foreground">{appt.name}</h4>
                    <Badge variant="outline" className="bg-pastel-green-bg text-pastel-green-txt border-0">Scheduled</Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-muted-foreground font-medium">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-pastel-accent" />
                      {appt.time} (2 hours duration)
                    </div>
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-pastel-accent" />
                      Tech: Mike Davis
                    </div>
                    <div className="flex items-center gap-2 sm:col-span-2">
                      <MapPin size={14} className="text-pastel-accent" />
                      {appt.detail.split('·')[1]}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
