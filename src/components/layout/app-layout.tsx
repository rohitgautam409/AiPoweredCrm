"use client"

import { Sidebar } from "./sidebar"
import { TopNav } from "./top-nav"

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:ml-[260px] min-h-screen p-4 md:p-6 lg:p-8 transition-all duration-300">
        <TopNav />
        {children}
      </main>
    </div>
  )
}
