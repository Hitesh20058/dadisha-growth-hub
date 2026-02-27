import { useLeads } from '@/contexts/LeadContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { employees } from '@/data/mockData';

export default function Reports() {
  const { leads } = useLeads();

  const conversionRate = leads.length > 0 ? ((leads.filter(l => l.status === 'Converted').length / leads.length) * 100).toFixed(1) : '0';

  const employeeStats = employees.map(emp => {
    const empLeads = leads.filter(l => l.assignedTo === emp);
    return {
      name: emp,
      total: empLeads.length,
      converted: empLeads.filter(l => l.status === 'Converted').length,
      active: empLeads.filter(l => !['Converted', 'Lost'].includes(l.status)).length,
      lost: empLeads.filter(l => l.status === 'Lost').length,
      rate: empLeads.length > 0 ? ((empLeads.filter(l => l.status === 'Converted').length / empLeads.length) * 100).toFixed(0) : '0',
    };
  });

  const monthlyData = [
    { month: 'Oct', leads: 12, converted: 3 },
    { month: 'Nov', leads: 18, converted: 5 },
    { month: 'Dec', leads: 15, converted: 4 },
    { month: 'Jan', leads: 22, converted: 7 },
    { month: 'Feb', leads: leads.length, converted: leads.filter(l => l.status === 'Converted').length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">Reports</h1>
        <p className="page-subheader">Conversion and performance analytics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card">
          <p className="text-sm text-muted-foreground">Overall Conversion Rate</p>
          <p className="text-3xl font-bold text-primary">{conversionRate}%</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-muted-foreground">Total Converted</p>
          <p className="text-3xl font-bold text-success">{leads.filter(l => l.status === 'Converted').length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-muted-foreground">Active Pipeline</p>
          <p className="text-3xl font-bold text-foreground">{leads.filter(l => !['Converted', 'Lost'].includes(l.status)).length}</p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(214, 20%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="leads" name="Total Leads" fill="hsl(215, 70%, 45%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="converted" name="Converted" fill="hsl(152, 60%, 42%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Employee Performance</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead className="text-center">Total Leads</TableHead>
                <TableHead className="text-center">Active</TableHead>
                <TableHead className="text-center">Converted</TableHead>
                <TableHead className="text-center">Lost</TableHead>
                <TableHead className="text-center">Conv. Rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employeeStats.map(emp => (
                <TableRow key={emp.name}>
                  <TableCell className="font-medium">{emp.name}</TableCell>
                  <TableCell className="text-center">{emp.total}</TableCell>
                  <TableCell className="text-center">{emp.active}</TableCell>
                  <TableCell className="text-center text-success font-medium">{emp.converted}</TableCell>
                  <TableCell className="text-center text-destructive">{emp.lost}</TableCell>
                  <TableCell className="text-center font-medium">{emp.rate}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
