import { useState, useMemo } from 'react';
import { useLeads } from '@/contexts/LeadContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, CalendarClock, CheckCircle2 } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';

export default function FollowUps() {
  const { leads, followUps, addFollowUp, completeFollowUp } = useLeads();
  const [formOpen, setFormOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  const sorted = useMemo(() => {
    return [...followUps].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });
  }, [followUps]);

  const overdue = followUps.filter(f => !f.completed && isPast(new Date(f.date)) && !isToday(new Date(f.date))).length;
  const todayCount = followUps.filter(f => !f.completed && isToday(new Date(f.date))).length;
  const completedCount = followUps.filter(f => f.completed).length;

  const getLeadName = (leadId: string) => leads.find(l => l.id === leadId)?.name || 'Unknown';
  const getLeadCompany = (leadId: string) => leads.find(l => l.id === leadId)?.company || '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !date) return;
    addFollowUp({ leadId: selectedLead, date: new Date(date).toISOString(), notes, completed: false });
    setFormOpen(false);
    setSelectedLead('');
    setDate('');
    setNotes('');
  };

  const getDateStyle = (d: string, completed: boolean) => {
    if (completed) return 'text-muted-foreground';
    if (isPast(new Date(d)) && !isToday(new Date(d))) return 'text-destructive font-medium';
    if (isToday(new Date(d))) return 'text-warning font-medium';
    return 'text-foreground';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-header">Follow-ups</h1>
          <p className="page-subheader">Manage your scheduled follow-ups</p>
        </div>
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" /> Schedule Follow-up
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card flex items-center gap-3">
          <CalendarClock className="h-5 w-5 text-destructive" />
          <div>
            <p className="text-sm text-muted-foreground">Overdue</p>
            <p className="text-xl font-bold">{overdue}</p>
          </div>
        </div>
        <div className="stat-card flex items-center gap-3">
          <CalendarClock className="h-5 w-5 text-warning" />
          <div>
            <p className="text-sm text-muted-foreground">Due Today</p>
            <p className="text-xl font-bold">{todayCount}</p>
          </div>
        </div>
        <div className="stat-card flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <div>
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-xl font-bold">{completedCount}</p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">All Follow-ups</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {sorted.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground text-sm">No follow-ups scheduled</p>
            ) : (
              sorted.map(f => (
                <div key={f.id} className={`flex items-center gap-4 px-6 py-3.5 ${f.completed ? 'opacity-60' : ''}`}>
                  <Checkbox checked={f.completed} onCheckedChange={() => completeFollowUp(f.id)} disabled={f.completed} />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${f.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {getLeadName(f.leadId)}
                      <span className="text-muted-foreground font-normal ml-2">{getLeadCompany(f.leadId)}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{f.notes}</p>
                  </div>
                  <p className={`text-xs whitespace-nowrap ${getDateStyle(f.date, f.completed)}`}>
                    {format(new Date(f.date), 'MMM d, yyyy · h:mm a')}
                  </p>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule Follow-up</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Lead</Label>
              <Select value={selectedLead} onValueChange={setSelectedLead}>
                <SelectTrigger><SelectValue placeholder="Select a lead" /></SelectTrigger>
                <SelectContent>{leads.map(l => <SelectItem key={l.id} value={l.id}>{l.name} — {l.company}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Date & Time</Label>
              <Input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label>Notes</Label>
              <Textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>Cancel</Button>
              <Button type="submit">Schedule</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
