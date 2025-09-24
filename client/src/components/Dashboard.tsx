import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle2, Clock, FileText, Users, TrendingUp } from 'lucide-react';

interface DashboardProps {
  role: 'admin' | 'editor' | 'viewer';
}

export default function Dashboard({ role }: DashboardProps) {
  // Todo: replace with real data from API
  const complianceData = [
    { standard: 'IFS v8', score: 85, color: '#22c55e' },
    { standard: 'BRCGS v9', score: 92, color: '#3b82f6' },
    { standard: 'FSSC 22000', score: 78, color: '#f59e0b' },
    { standard: 'ISO 22000', score: 88, color: '#10b981' },
    { standard: 'HACCP', score: 95, color: '#06b6d4' }
  ];

  const riskData = [
    { name: 'Low', value: 65, color: '#22c55e' },
    { name: 'Medium', value: 28, color: '#f59e0b' },
    { name: 'High', value: 7, color: '#ef4444' }
  ];

  const overdueTasks = [
    { id: 1, title: 'Allergen Management SOP Review', owner: 'M. Schmidt', daysOverdue: 5, risk: 'high' },
    { id: 2, title: 'Cleaning Plan Validation', owner: 'K. Weber', daysOverdue: 2, risk: 'medium' },
    { id: 3, title: 'Supplier Audit Documentation', owner: 'T. Mueller', daysOverdue: 8, risk: 'high' }
  ];

  const upcomingReviews = [
    { id: 1, document: 'Traceability Procedure', reviewer: 'L. Fischer', dueDate: '2025-01-15', status: 'pending' },
    { id: 2, document: 'HACCP Plan v2.1', reviewer: 'R. Hoffmann', dueDate: '2025-01-18', status: 'in-review' },
    { id: 3, document: 'Pest Control SOP', reviewer: 'S. Wagner', dueDate: '2025-01-22', status: 'pending' }
  ];

  const getRiskBadge = (risk: string) => {
    const variants = {
      low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return <Badge className={variants[risk as keyof typeof variants]}>{risk.toUpperCase()}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      'in-review': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      approved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    };
    return <Badge className={variants[status as keyof typeof variants]}>{status.replace('-', ' ').toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-6" data-testid="dashboard-main">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card data-testid="card-overall-compliance">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Compliance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">87.6%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.3%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-active-standards">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Standards</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              2 pending updates
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-overdue-actions">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Actions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">12</div>
            <p className="text-xs text-muted-foreground">
              3 high priority
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-pending-reviews">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              Due within 30 days
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card data-testid="card-compliance-scores">
          <CardHeader>
            <CardTitle>Compliance Scores by Standard</CardTitle>
            <CardDescription>Current compliance percentage for each standard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={complianceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="standard" />
                  <YAxis domain={[0, 100]} />
                  <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-risk-distribution">
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
            <CardDescription>Current risk assessment across all requirements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {riskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card data-testid="card-overdue-tasks">
          <CardHeader>
            <CardTitle>Overdue Tasks</CardTitle>
            <CardDescription>Actions that require immediate attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {overdueTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{task.title}</p>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm text-muted-foreground">Owner: {task.owner}</p>
                      <span className="text-xs text-destructive font-medium">
                        {task.daysOverdue} days overdue
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getRiskBadge(task.risk)}
                    {role !== 'viewer' && (
                      <Button size="sm" variant="outline" data-testid={`button-edit-task-${task.id}`}>
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-upcoming-reviews">
          <CardHeader>
            <CardTitle>Upcoming Reviews</CardTitle>
            <CardDescription>Documents scheduled for review</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingReviews.map((review) => (
                <div key={review.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{review.document}</p>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm text-muted-foreground">Reviewer: {review.reviewer}</p>
                      <span className="text-xs text-muted-foreground">Due: {review.dueDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusBadge(review.status)}
                    {role !== 'viewer' && (
                      <Button size="sm" variant="outline" data-testid={`button-review-${review.id}`}>
                        Review
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      {role !== 'viewer' && (
        <Card data-testid="card-quick-actions">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button data-testid="button-upload-document">
                <FileText className="mr-2 h-4 w-4" />
                Upload Document
              </Button>
              <Button variant="outline" data-testid="button-create-action">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Create Action Item
              </Button>
              <Button variant="outline" data-testid="button-schedule-audit">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Schedule Audit
              </Button>
              {role === 'admin' && (
                <Button variant="outline" data-testid="button-manage-users">
                  <Users className="mr-2 h-4 w-4" />
                  Manage Users
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}