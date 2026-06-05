export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'booked' | 'pending' | 'missed' | 'ai-called' | 'won' | 'lost';
export type LeadSource = 'form' | 'call' | 'organic' | 'referral';
export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'rescheduled';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  source: LeadSource;
  campaign?: string;
  problem: string;
  status: LeadStatus;
  time: string;
  aiAction: string;
  assignedUser?: string;
  revenueValue?: number;
  createdDate?: string;
  lastContacted?: string;
}

export interface Appointment {
  id: string;
  day: string;
  month: string;
  name: string;
  detail: string;
  time: string;
  leadId?: string;
  location?: string;
  assignedTechnician?: string;
  status?: AppointmentStatus;
}

export interface ProblemStat {
  iconName: string;
  name: string;
  count: number;
  pct: number;
}

export interface SMSLogEntry {
  id: string;
  lead: string;
  sent: string;
  preview: string;
  reply: string;
  status: LeadStatus;
}

export interface SMSMessage {
  id: string;
  type: 'meta' | 'ai' | 'lead';
  text: string;
}

export interface CallRecording {
  id: string;
  name: string;
  type: 'Inbound' | 'Outbound';
  duration: string;
  outcome: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  time: string;
  source?: string;
}

export interface ActivityFeedItem {
  id: string;
  type: 'inbound' | 'outbound' | 'sms' | 'booked';
  name: string;
  desc: string;
  time: string;
  color: string;
}

export interface DashboardMetrics {
  totalLeads: number;
  leadsGrowth: number;
  appointmentsBooked: number;
  appointmentsGrowth: number;
  inboundCalls: number;
  callsGrowth: number;
  costPerLead: number;
  cplGrowth: number;
}
