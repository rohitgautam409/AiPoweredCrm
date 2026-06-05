"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useUIStore } from "@/store/ui-store"
import {
  LayoutDashboard,
  Users,
  Calendar,
  PhoneOutgoing,
  PhoneIncoming,
  MessageSquare,
  Megaphone,
  TrendingUp,
  Home,
  X
} from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()
  const { isSidebarOpen, closeSidebar } = useUIStore()

  const navItems = [
    {
      label: "Overview",
      items: [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, badge: "3" },
        { name: "All leads", href: "/leads", icon: Users, badge: "148" },
        { name: "Appointments", href: "/appointments", icon: Calendar },
      ]
    },
    {
      label: "Automation",
      items: [
        { name: "Outbound AI", href: "/outbound-ai", icon: PhoneOutgoing },
        { name: "Inbound AI", href: "/inbound-ai", icon: PhoneIncoming },
        { name: "SMS log", href: "/sms-log", icon: MessageSquare },
      ]
    },
    {
      label: "Ads",
      items: [
        { name: "Meta campaigns", href: "/campaigns", icon: Megaphone },
        { name: "Analytics", href: "/analytics", icon: TrendingUp },
      ]
    }
  ]

  const sidebarContent = (
    <>
      <div className="flex items-center gap-3.5 px-6 pt-7 pb-5 border-b border-border">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pastel-accent to-pastel-accent2 flex items-center justify-center text-white shrink-0 shadow-sm">
          <Home size={20} />
        </div>
        <div>
          <div className="text-base font-bold text-foreground leading-tight">HVAC Boss</div>
          <div className="text-[10px] font-semibold text-muted-foreground tracking-wide uppercase mt-0.5">AI Lead System</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {navItems.map((section, idx) => (
          <div key={idx} className="px-4 py-3">
            <div className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase px-3 pb-2.5">
              {section.label}
            </div>
            <div className="flex flex-col gap-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (pathname === '/' && item.href === '/dashboard')
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => closeSidebar()}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-pastel-purple-bg text-pastel-purple-txt font-semibold"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon size={18} />
                    {item.name}
                    {item.badge && (
                      <span className="ml-auto bg-pastel-accent text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto p-5 border-t border-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-pastel-accent2 flex items-center justify-center text-white font-bold text-sm shrink-0">
          HB
        </div>
        <div>
          <div className="text-[13px] font-semibold text-foreground">HVAC Boss</div>
          <div className="text-[11px] font-medium text-muted-foreground mt-0.5">Business owner</div>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-800/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-sidebar border-r border-sidebar-border z-50 flex flex-col transition-transform duration-300 ease-in-out w-[260px] ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {sidebarContent}
        
        {/* Mobile Close Button */}
        <button 
          onClick={closeSidebar}
          className="lg:hidden absolute top-7 right-4 p-2 text-muted-foreground hover:bg-secondary rounded-lg"
        >
          <X size={20} />
        </button>
      </aside>
    </>
  )
}
