import React, { createContext, useContext, useState, useCallback } from 'react';
import { Lead, FollowUp, Activity } from '@/types/lead';
import { initialLeads, initialFollowUps, initialActivities } from '@/data/mockData';

interface LeadContextType {
  leads: Lead[];
  followUps: FollowUp[];
  activities: Activity[];
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateLead: (id: string, data: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  addFollowUp: (followUp: Omit<FollowUp, 'id' | 'createdAt'>) => void;
  completeFollowUp: (id: string) => void;
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;
}

const LeadContext = createContext<LeadContextType | null>(null);

export const useLeads = () => {
  const ctx = useContext(LeadContext);
  if (!ctx) throw new Error('useLeads must be used within LeadProvider');
  return ctx;
};

export const LeadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [followUps, setFollowUps] = useState<FollowUp[]>(initialFollowUps);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const addLead = useCallback((data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const lead: Lead = { ...data, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
    setLeads(prev => [lead, ...prev]);
    setActivities(prev => [{ id: crypto.randomUUID(), leadId: lead.id, type: 'created', description: 'Lead created', user: data.assignedTo, timestamp: now }, ...prev]);
  }, []);

  const updateLead = useCallback((id: string, data: Partial<Lead>) => {
    const now = new Date().toISOString();
    setLeads(prev => prev.map(l => l.id === id ? { ...l, ...data, updatedAt: now } : l));
    if (data.status) {
      setActivities(prev => [{ id: crypto.randomUUID(), leadId: id, type: 'status_change', description: `Status changed to ${data.status}`, user: data.assignedTo || 'System', timestamp: now }, ...prev]);
    }
  }, []);

  const deleteLead = useCallback((id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
    setFollowUps(prev => prev.filter(f => f.leadId !== id));
  }, []);

  const addFollowUp = useCallback((data: Omit<FollowUp, 'id' | 'createdAt'>) => {
    const now = new Date().toISOString();
    setFollowUps(prev => [{ ...data, id: crypto.randomUUID(), createdAt: now }, ...prev]);
    setActivities(prev => [{ id: crypto.randomUUID(), leadId: data.leadId, type: 'follow_up', description: `Follow-up scheduled: ${data.notes}`, user: 'System', timestamp: now }, ...prev]);
  }, []);

  const completeFollowUp = useCallback((id: string) => {
    setFollowUps(prev => prev.map(f => f.id === id ? { ...f, completed: true } : f));
  }, []);

  const addActivity = useCallback((data: Omit<Activity, 'id' | 'timestamp'>) => {
    setActivities(prev => [{ ...data, id: crypto.randomUUID(), timestamp: new Date().toISOString() }, ...prev]);
  }, []);

  return (
    <LeadContext.Provider value={{ leads, followUps, activities, addLead, updateLead, deleteLead, addFollowUp, completeFollowUp, addActivity }}>
      {children}
    </LeadContext.Provider>
  );
};
