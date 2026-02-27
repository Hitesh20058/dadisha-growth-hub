import { Users, UserPlus, CalendarClock, TrendingUp } from 'lucide-react';
import { useLeads } from '@/contexts/LeadContext';
import { StatusBadge } from '@/components/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { format } from 'date-fns';

const COLORS = [
  'hsl(200, 80%, 50%)',   // info
  'hsl(215, 70%, 45%)',   // primary
  'hsl(38, 92%, 50%)',    // warning
  'hsl(152, 60%, 42%)',   // success
  'hsl(0, 72%, 51%)',     // destructive
];

export default function Dashboard() {
  const { leads, followUps, activities } = useLeads();

  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'New').length;
  const followUpsDue = followUps.filter(f => !f.completed).length;
  const converted = leads.filter(l => l.status === 'Converted').length;

  const stats = [
    { label: 'Total Leads', value: totalLeads, icon: Users, color: 'text-primary' },
    { label: 'New Leads', value: newLeads, icon: UserPlus, color: 'text-info' },
    { label: 'Follow-ups Due', value: followUpsDue, icon: CalendarClock, color: 'text-warning' },
    { label: 'Conversions', value: converted, icon: TrendingUp, color: 'text-success' },
  ];

  const statusData = ['New', 'Contacted', 'Follow-up', 'Converted', 'Lost'].map(s => ({
    name: s,
    value: leads.filter(l => l.status === s).length,
  }));

  const sourceData = ['Website', 'Referral', 'Cold Call', 'Social Media', 'Email Campaign', 'Trade Show'].map(s => ({
    name: s,
    value: leads.filter(l => l.source === s).length,
  })).filter(s => s.value > 0);

  const recentLeads = [...leads].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  const recentActivities = activities.slice(0, 6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">Dashboard</h1>
        <p className="page-subheader">Overview of your lead management pipeline</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="stat-card flex items-start gap-4">
            <div className={`p-2.5 rounded-lg bg-muted ${s.color}`}>
              <s.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Leads by Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" outerRadius={90} innerRadius={50} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                    {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Leads by Source</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sourceData}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="hsl(215, 70%, 45%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Recent Leads</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {recentLeads.map(lead => (
                <div key={lead.id} className="flex items-center justify-between px-6 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{lead.name}</p>
                    <p className="text-xs text-muted-foreground">{lead.company}</p>
                  </div>
                  <StatusBadge status={lead.status} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {recentActivities.map(activity => (
                <div key={activity.id} className="px-6 py-3">
                  <p className="text-sm text-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{activity.user} · {format(new Date(activity.timestamp), 'MMM d, h:mm a')}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
