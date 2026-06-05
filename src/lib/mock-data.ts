import { 
  Lead, 
  Appointment, 
  ProblemStat, 
  SMSLogEntry, 
  SMSMessage, 
  CallRecording, 
  ActivityFeedItem 
} from '@/types';

export const mockLeads: Lead[] = [
  { id: '1', name: 'James Carter', phone: '(214) 555-0142', source: 'form', problem: 'AC Replacement', time: '10:24 AM', aiAction: 'Called & booked', status: 'booked' },
  { id: '2', name: 'Maria Gonzalez', phone: '(972) 555-0381', source: 'call', problem: 'Furnace repair', time: '10:51 AM', aiAction: 'Left voicemail', status: 'pending' },
  { id: '3', name: 'Derek Thompson', phone: '(469) 555-0217', source: 'form', problem: 'Full HVAC Install', time: '11:15 AM', aiAction: 'SMS sent', status: 'ai-called' },
  { id: '4', name: 'Sandra Liu', phone: '(214) 555-0496', source: 'call', problem: 'Duct Cleaning', time: '11:42 AM', aiAction: 'No response', status: 'missed' },
  { id: '5', name: 'Robert Haines', phone: '(817) 555-0334', source: 'form', problem: 'Thermostat setup', time: '12:03 PM', aiAction: 'Appt set', status: 'booked' },
  { id: '6', name: 'Ashley Pham', phone: '(214) 555-0178', source: 'form', problem: 'AC blowing warm', time: '12:30 PM', aiAction: 'Called & booked', status: 'booked' },
  { id: '7', name: 'Marcus Bell', phone: '(972) 555-0412', source: 'call', problem: 'Routine Maintenance', time: '1:05 PM', aiAction: 'Transferred', status: 'pending' },
  { id: '8', name: 'Karen White', phone: '(469) 555-0055', source: 'form', problem: 'Commercial HVAC', time: '1:33 PM', aiAction: 'SMS & call', status: 'ai-called' },
];

export const mockAppointments: Appointment[] = [
  { id: 'a1', day: '23', month: 'JUN', name: 'James Carter', detail: 'AC Replacement · 3421 Oak Dr', time: '9:00 AM' },
  { id: 'a2', day: '24', month: 'JUN', name: 'Robert Haines', detail: 'Thermostat setup · 1802 Elm St', time: '11:30 AM' },
  { id: 'a3', day: '24', month: 'JUN', name: 'Ashley Pham', detail: 'AC blowing warm · 5609 Pine Ave', time: '2:00 PM' },
  { id: 'a4', day: '25', month: 'JUN', name: 'Connie Marsh', detail: 'Full HVAC Install · 7201 Maple Ln', time: '10:00 AM' },
  { id: 'a5', day: '26', month: 'JUN', name: 'Trent Moore', detail: 'Furnace repair · 933 Cedar Blvd', time: '1:00 PM' },
];

export const mockProblems: ProblemStat[] = [
  { iconName: 'fan', name: 'AC blowing warm', count: 42, pct: 28 },
  { iconName: 'flame', name: 'Furnace not heating', count: 35, pct: 24 },
  { iconName: 'thermometer-snow', name: 'Complete System Failure', count: 28, pct: 19 },
  { iconName: 'wrench', name: 'Routine Maintenance', count: 22, pct: 15 },
  { iconName: 'wind', name: 'Ductwork issues', count: 14, pct: 9 },
  { iconName: 'cpu', name: 'Thermostat replacement', count: 7, pct: 5 },
];

export const mockSMSLog: SMSLogEntry[] = [
  { id: 's1', lead: 'James Carter', sent: '10:25 AM', preview: 'Hi James! Just saw your AC inquiry...', reply: 'Yes, interested!', status: 'booked' },
  { id: 's2', lead: 'Maria Gonzalez', sent: '10:52 AM', preview: 'Hey Maria, our AI just tried calling...', reply: '—', status: 'pending' },
  { id: 's3', lead: 'Derek Thompson', sent: '11:16 AM', preview: 'Derek, we have a free inspection...', reply: 'What time works?', status: 'ai-called' },
  { id: 's4', lead: 'Sandra Liu', sent: '11:43 AM', preview: 'Hi Sandra! We noticed your inquiry...', reply: '—', status: 'missed' },
  { id: 's5', lead: 'Robert Haines', sent: '12:04 PM', preview: 'Robert, your appointment is confirmed!', reply: 'Thanks!', status: 'booked' },
];

export const mockSMSConversation: SMSMessage[] = [
  { id: 'm1', type: 'meta', text: 'Today, 10:24 AM' },
  { id: 'm2', type: 'ai', text: 'Hi James! I\'m an AI assistant from HVAC Boss. I saw you submitted a request about your AC blowing warm. We have a certified tech available this week — want to book a free inspection?' },
  { id: 'm3', type: 'lead', text: 'Yes definitely, it is so hot in here' },
  { id: 'm4', type: 'ai', text: 'I\'m sorry to hear that. I can get a tech out to you as early as tomorrow morning. Does 9:00 AM work for you at your address?' },
  { id: 'm5', type: 'lead', text: '9am works perfect' },
  { id: 'm6', type: 'ai', text: 'Perfect! You\'re booked for Monday June 23rd at 9:00 AM. Our tech Mike will arrive at 3421 Oak Dr. You\'ll get a reminder 1 hour before. Anything else?' },
  { id: 'm7', type: 'lead', text: 'Nope that\'s great, thanks!' },
  { id: 'm8', type: 'ai', text: 'Great! See you Monday. Stay cool!' },
];

export const mockRecordings: CallRecording[] = [
  { id: 'r1', name: 'James Carter', type: 'Inbound', duration: '3m 42s', outcome: 'Booked', sentiment: 'positive', time: '10:28 AM' },
  { id: 'r2', name: 'Maria Gonzalez', type: 'Outbound', duration: '1m 15s', outcome: 'Voicemail', sentiment: 'neutral', time: '10:53 AM' },
  { id: 'r3', name: 'Robert Haines', type: 'Inbound', duration: '4m 07s', outcome: 'Booked', sentiment: 'positive', time: '12:05 PM' },
  { id: 'r4', name: 'Sandra Liu', type: 'Outbound', duration: '0m 45s', outcome: 'No answer', sentiment: 'neutral', time: '11:44 AM' },
  { id: 'r5', name: 'Derek Thompson', type: 'Outbound', duration: '2m 31s', outcome: 'Follow-up', sentiment: 'positive', time: '11:18 AM' },
  { id: 'r6', name: 'Ashley Pham', type: 'Inbound', duration: '3m 19s', outcome: 'Booked', sentiment: 'positive', time: '12:32 PM' },
  { id: 'r7', name: 'Marcus Bell', type: 'Inbound', duration: '5m 02s', outcome: 'Pending', sentiment: 'neutral', time: '1:06 PM' },
];

export const mockActivity: ActivityFeedItem[] = [
  { id: 'act1', type: 'inbound', name: 'Ashley Pham', desc: 'Inbound call · Booked for Fri 2pm', time: '2m ago', color: 'var(--pastel-purple-txt)' },
  { id: 'act2', type: 'outbound', name: 'AI called Marcus Bell', desc: 'Outbound · Connected · Transferred', time: '5m ago', color: 'var(--pastel-blue-txt)' },
  { id: 'act3', type: 'sms', name: 'Derek Thompson replied', desc: 'SMS · "What time works?"', time: '8m ago', color: 'var(--pastel-cyan-txt)' },
  { id: 'act4', type: 'booked', name: 'Robert Haines', desc: 'Appointment confirmed · Wed 11:30 AM', time: '18m ago', color: 'var(--pastel-yellow-txt)' },
  { id: 'act5', type: 'inbound', name: 'James Carter', desc: 'Inbound call · 3m 42s · Booked', time: '31m ago', color: 'var(--pastel-green-txt)' },
];

export const mockChartLabels = ['Jun 9','Jun 10','Jun 11','Jun 12','Jun 13','Jun 14','Jun 15','Jun 16','Jun 17','Jun 18','Jun 19','Jun 20','Jun 21','Jun 22'];
export const mockFormData = [8, 6, 10, 7, 9, 5, 11, 8, 12, 9, 7, 11, 10, 8];
export const mockCallData = [4, 5, 3, 6, 4, 7, 5, 6, 4, 8, 5, 6, 7, 5];

export const mockSourceDonutData = [
  { name: 'Form fills', value: 85, fill: 'var(--pastel-accent)' },
  { name: 'Direct calls', value: 63, fill: 'var(--pastel-cyan-txt)' },
  { name: 'No answer', value: 12, fill: 'var(--pastel-yellow-txt)' },
];

export const mockChartData = mockChartLabels.map((label, index) => ({
  name: label,
  form: mockFormData[index],
  call: mockCallData[index],
}));
