export type LeadStatus = 'New' | 'Contacted' | 'Follow-up' | 'Converted' | 'Lost';
export type LeadSource = 'Website' | 'Referral' | 'Cold Call' | 'Social Media' | 'Email Campaign' | 'Trade Show' | 'Other';
export type UserRole = 'admin' | 'sales';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  source: LeadSource;
  status: LeadStatus;
  assignedTo: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface FollowUp {
  id: string;
  leadId: string;
  date: string;
  notes: string;
  completed: boolean;
  createdAt: string;
}

export interface Activity {
  id: string;
  leadId: string;
  type: 'created' | 'updated' | 'status_change' | 'follow_up' | 'note';
  description: string;
  user: string;
  timestamp: string;
}
