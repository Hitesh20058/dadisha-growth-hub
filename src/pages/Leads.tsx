import { useState, useMemo } from 'react';
import { useLeads } from '@/contexts/LeadContext';
import { useAuth } from '@/contexts/AuthContext';
import { LeadFormDialog } from '@/components/LeadFormDialog';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Plus, Search, Pencil, Trash2, Eye } from 'lucide-react';
import { Lead, LeadStatus } from '@/types/lead';
import { format } from 'date-fns';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Leads() {
  const { leads, addLead, updateLead, deleteLead, activities } = useLeads();
  const { isAdmin } = useAuth();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editLead, setEditLead] = useState<Lead | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewLead, setViewLead] = useState<Lead | null>(null);

  const filtered = useMemo(() => {
    return leads.filter(l => {
      const matchesSearch = !search || [l.name, l.company, l.email, l.phone].some(f => f.toLowerCase().includes(search.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [leads, search, statusFilter]);

  const handleSubmit = (data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editLead) {
      updateLead(editLead.id, data);
    } else {
      addLead(data);
    }
    setEditLead(null);
  };

  const handleDelete = () => {
    if (deleteId) deleteLead(deleteId);
    setDeleteId(null);
  };

  const leadActivities = viewLead ? activities.filter(a => a.leadId === viewLead.id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-header">Leads</h1>
          <p className="page-subheader">{leads.length} total leads</p>
        </div>
        <Button onClick={() => { setEditLead(null); setFormOpen(true); }}>
          <Plus className="h-4 w-4 mr-1.5" /> Add Lead
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            {(['New', 'Contacted', 'Follow-up', 'Converted', 'Lost'] as LeadStatus[]).map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="table-container">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden md:table-cell">Company</TableHead>
              <TableHead className="hidden lg:table-cell">Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Assigned To</TableHead>
              <TableHead className="hidden lg:table-cell">Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No leads found</TableCell></TableRow>
            ) : (
              filtered.map(lead => (
                <TableRow key={lead.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setViewLead(lead)}>
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{lead.company}</TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">{lead.email}</TableCell>
                  <TableCell><StatusBadge status={lead.status} /></TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{lead.assignedTo}</TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">{format(new Date(lead.createdAt), 'MMM d, yyyy')}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1" onClick={e => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setViewLead(lead)}><Eye className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditLead(lead); setFormOpen(true); }}><Pencil className="h-3.5 w-3.5" /></Button>
                      {isAdmin && <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(lead.id)}><Trash2 className="h-3.5 w-3.5" /></Button>}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <LeadFormDialog open={formOpen} onClose={() => { setFormOpen(false); setEditLead(null); }} onSubmit={handleSubmit} lead={editLead} />

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Lead</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone. Are you sure?</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={!!viewLead} onOpenChange={() => setViewLead(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Lead Details</DialogTitle>
          </DialogHeader>
          {viewLead && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Name</span><p className="font-medium">{viewLead.name}</p></div>
                <div><span className="text-muted-foreground">Company</span><p className="font-medium">{viewLead.company}</p></div>
                <div><span className="text-muted-foreground">Email</span><p className="font-medium">{viewLead.email}</p></div>
                <div><span className="text-muted-foreground">Phone</span><p className="font-medium">{viewLead.phone}</p></div>
                <div><span className="text-muted-foreground">Source</span><p className="font-medium">{viewLead.source}</p></div>
                <div><span className="text-muted-foreground">Status</span><p><StatusBadge status={viewLead.status} /></p></div>
                <div><span className="text-muted-foreground">Assigned To</span><p className="font-medium">{viewLead.assignedTo}</p></div>
                <div><span className="text-muted-foreground">Created</span><p className="font-medium">{format(new Date(viewLead.createdAt), 'MMM d, yyyy')}</p></div>
              </div>
              {viewLead.notes && (
                <div className="text-sm"><span className="text-muted-foreground">Notes</span><p className="mt-1 text-foreground">{viewLead.notes}</p></div>
              )}
              <div>
                <h4 className="text-sm font-medium mb-2">Activity Log</h4>
                {leadActivities.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No activity yet</p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {leadActivities.map(a => (
                      <div key={a.id} className="flex gap-3 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <div>
                          <p className="text-foreground">{a.description}</p>
                          <p className="text-xs text-muted-foreground">{a.user} · {format(new Date(a.timestamp), 'MMM d, h:mm a')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
