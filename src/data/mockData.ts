import { Lead, FollowUp, Activity, User } from '@/types/lead';

export const users: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@dadisha.com', role: 'admin' },
  { id: '2', name: 'Priya Sharma', email: 'priya@dadisha.com', role: 'sales' },
  { id: '3', name: 'Rahul Verma', email: 'rahul@dadisha.com', role: 'sales' },
  { id: '4', name: 'Anita Patel', email: 'anita@dadisha.com', role: 'sales' },
];

export const employees = users.filter(u => u.role === 'sales').map(u => u.name);

export const initialLeads: Lead[] = [
  { id: '1', name: 'Vikram Mehta', company: 'TechVista Solutions', phone: '+91 98765 43210', email: 'vikram@techvista.in', source: 'Website', status: 'New', assignedTo: 'Priya Sharma', notes: 'Interested in enterprise plan', createdAt: '2026-02-20T10:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },
  { id: '2', name: 'Sneha Kapoor', company: 'GreenLeaf Industries', phone: '+91 87654 32109', email: 'sneha@greenleaf.co', source: 'Referral', status: 'Contacted', assignedTo: 'Rahul Verma', notes: 'Met at Delhi conference', createdAt: '2026-02-18T09:00:00Z', updatedAt: '2026-02-22T14:00:00Z' },
  { id: '3', name: 'Arjun Reddy', company: 'Nexus Corp', phone: '+91 76543 21098', email: 'arjun@nexuscorp.com', source: 'Cold Call', status: 'Follow-up', assignedTo: 'Priya Sharma', notes: 'Needs demo next week', createdAt: '2026-02-15T11:30:00Z', updatedAt: '2026-02-25T16:00:00Z' },
  { id: '4', name: 'Meera Joshi', company: 'Skyline Ventures', phone: '+91 65432 10987', email: 'meera@skyline.in', source: 'Social Media', status: 'Converted', assignedTo: 'Anita Patel', notes: 'Signed annual contract', createdAt: '2026-02-10T08:00:00Z', updatedAt: '2026-02-24T12:00:00Z' },
  { id: '5', name: 'Karan Singh', company: 'BluePeak Ltd', phone: '+91 54321 09876', email: 'karan@bluepeak.com', source: 'Email Campaign', status: 'Lost', assignedTo: 'Rahul Verma', notes: 'Went with competitor', createdAt: '2026-02-08T13:00:00Z', updatedAt: '2026-02-20T09:00:00Z' },
  { id: '6', name: 'Deepa Nair', company: 'Coral Systems', phone: '+91 43210 98765', email: 'deepa@coralsys.in', source: 'Trade Show', status: 'New', assignedTo: 'Anita Patel', notes: 'Collected card at expo', createdAt: '2026-02-26T15:00:00Z', updatedAt: '2026-02-26T15:00:00Z' },
  { id: '7', name: 'Rajesh Kumar', company: 'Pinnacle Group', phone: '+91 32109 87654', email: 'rajesh@pinnacle.com', source: 'Website', status: 'Contacted', assignedTo: 'Priya Sharma', notes: 'Requested pricing', createdAt: '2026-02-24T10:30:00Z', updatedAt: '2026-02-26T11:00:00Z' },
  { id: '8', name: 'Fatima Sheikh', company: 'Oasis Traders', phone: '+91 21098 76543', email: 'fatima@oasis.in', source: 'Referral', status: 'Follow-up', assignedTo: 'Rahul Verma', notes: 'Follow up after proposal sent', createdAt: '2026-02-19T14:00:00Z', updatedAt: '2026-02-25T10:00:00Z' },
];

export const initialFollowUps: FollowUp[] = [
  { id: '1', leadId: '3', date: '2026-02-28T10:00:00Z', notes: 'Schedule product demo', completed: false, createdAt: '2026-02-25T16:00:00Z' },
  { id: '2', leadId: '8', date: '2026-02-27T14:00:00Z', notes: 'Check on proposal review', completed: false, createdAt: '2026-02-25T10:00:00Z' },
  { id: '3', leadId: '2', date: '2026-02-26T11:00:00Z', notes: 'Send case studies', completed: true, createdAt: '2026-02-22T14:00:00Z' },
  { id: '4', leadId: '7', date: '2026-03-01T09:00:00Z', notes: 'Share pricing document', completed: false, createdAt: '2026-02-26T11:00:00Z' },
];

export const initialActivities: Activity[] = [
  { id: '1', leadId: '1', type: 'created', description: 'Lead created', user: 'Priya Sharma', timestamp: '2026-02-20T10:00:00Z' },
  { id: '2', leadId: '2', type: 'status_change', description: 'Status changed from New to Contacted', user: 'Rahul Verma', timestamp: '2026-02-22T14:00:00Z' },
  { id: '3', leadId: '3', type: 'follow_up', description: 'Follow-up scheduled for demo', user: 'Priya Sharma', timestamp: '2026-02-25T16:00:00Z' },
  { id: '4', leadId: '4', type: 'status_change', description: 'Status changed to Converted', user: 'Anita Patel', timestamp: '2026-02-24T12:00:00Z' },
  { id: '5', leadId: '5', type: 'status_change', description: 'Status changed to Lost', user: 'Rahul Verma', timestamp: '2026-02-20T09:00:00Z' },
  { id: '6', leadId: '6', type: 'created', description: 'Lead created from trade show', user: 'Anita Patel', timestamp: '2026-02-26T15:00:00Z' },
  { id: '7', leadId: '7', type: 'note', description: 'Pricing information requested', user: 'Priya Sharma', timestamp: '2026-02-26T11:00:00Z' },
  { id: '8', leadId: '8', type: 'follow_up', description: 'Follow-up scheduled for proposal', user: 'Rahul Verma', timestamp: '2026-02-25T10:00:00Z' },
];
