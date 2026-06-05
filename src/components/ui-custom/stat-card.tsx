"use client"

import { ReactNode } from "react"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  iconBgColor: string;
  iconTextColor: string;
  change: string;
  trend: 'up' | 'down';
  onClick?: () => void;
}

export function StatCard({
  title,
  value,
  icon,
  iconBgColor,
  iconTextColor,
  change,
  trend,
  onClick
}: StatCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-card border border-border rounded-[24px] p-6 relative overflow-hidden transition-all duration-300 cursor-pointer shadow-[0_10px_40px_-10px_rgba(148,163,184,0.2)] hover:-translate-y-1 hover:shadow-[0_15px_50px_-10px_rgba(148,163,184,0.3)] group"
    >
      <div 
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: iconBgColor, color: iconTextColor }}
      >
        {icon}
      </div>
      
      <div className="text-[34px] font-bold leading-none mb-2 text-foreground tracking-tight">
        {value}
      </div>
      
      <div className="text-[13px] text-muted-foreground font-medium mb-3">
        {title}
      </div>
      
      <div className={`inline-flex items-center gap-1 text-[12px] font-semibold px-2.5 py-1 rounded-full ${
        trend === 'up' 
          ? 'bg-pastel-green-bg text-pastel-green-txt' 
          : 'bg-pastel-red-bg text-pastel-red-txt'
      }`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
  )
}
