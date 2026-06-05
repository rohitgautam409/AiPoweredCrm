"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export default function SettingsPage() {
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Settings saved successfully")
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out max-w-3xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Company Settings</h2>
        <p className="text-muted-foreground mt-1">Manage your business profile and team preferences.</p>
      </div>

      <Card className="p-6 rounded-[24px] shadow-sm border-border">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">Business Information</h3>
              <p className="text-sm text-muted-foreground">This information will be displayed on invoices and client communications.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" defaultValue="HVAC Boss LLC" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input id="industry" defaultValue="HVAC Services" disabled />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="address">Business Address</Label>
                <Input id="address" defaultValue="1234 Service Way, Dallas TX 75001" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Business Phone</Label>
                <Input id="phone" defaultValue="(214) 555-0199" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Support Email</Label>
                <Input id="email" defaultValue="support@hvacboss.com" />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <Button type="submit" className="bg-brand-primary text-primary-foreground hover:bg-brand-primary/90 px-8">
              Save Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
