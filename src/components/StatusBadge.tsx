import { Badge } from '@/components/ui/badge';
import { LeadStatus } from '@/types/lead';
import { cn } from '@/lib/utils';

const statusStyles: Record<LeadStatus, string> = {
  'New': 'bg-info/15 text-info border-info/20',
  'Contacted': 'bg-primary/10 text-primary border-primary/20',
  'Follow-up': 'bg-warning/15 text-warning border-warning/20',
  'Converted': 'bg-success/15 text-success border-success/20',
  'Lost': 'bg-destructive/10 text-destructive border-destructive/20',
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <Badge variant="outline" className={cn('font-medium text-xs', statusStyles[status])}>
      {status}
    </Badge>
  );
}
