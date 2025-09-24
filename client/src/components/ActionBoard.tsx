import { useState } from 'react';
import { Plus, Search, Filter, AlertTriangle, Clock, CheckCircle2, Calendar, User, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface ActionBoardProps {
  role: 'admin' | 'editor' | 'viewer';
}

interface ActionItem {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'done';
  risk: 'low' | 'medium' | 'high';
  dueDate: string;
  owner: string;
  department: string;
  requirementId?: string;
  requirementTitle?: string;
  createdDate: string;
  completedDate?: string;
}

export default function ActionBoard({ role }: ActionBoardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [selectedAction, setSelectedAction] = useState<ActionItem | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  // Todo: replace with real data from API
  const actions: ActionItem[] = [
    {
      id: '1',
      title: 'Update Allergen Management SOP',
      description: 'Review and update the allergen management standard operating procedure to align with new regulations.',
      status: 'in-progress',
      risk: 'high',
      dueDate: '2025-01-20',
      owner: 'M. Schmidt',
      department: 'Quality Assurance',
      requirementId: '1-2-1',
      requirementTitle: 'HACCP System - IFS Food v8',
      createdDate: '2024-12-01'
    },
    {
      id: '2',
      title: 'Conduct Supplier Audit for Raw Materials',
      description: 'Perform comprehensive audit of critical raw material suppliers according to company standards.',
      status: 'open',
      risk: 'medium',
      dueDate: '2025-02-15',
      owner: 'T. Mueller',
      department: 'Procurement',
      createdDate: '2024-12-10'
    },
    {
      id: '3',
      title: 'Update Cleaning Validation Procedures',
      description: 'Revise cleaning validation procedures to include new equipment and improved testing methods.',
      status: 'in-progress',
      risk: 'medium',
      dueDate: '2025-01-30',
      owner: 'K. Weber',
      department: 'Production',
      requirementId: '2-1-1',
      requirementTitle: 'Management Commitment - BRCGS v9',
      createdDate: '2024-11-25'
    },
    {
      id: '4',
      title: 'Implement New Traceability System',
      description: 'Deploy and validate new electronic traceability system for better product tracking.',
      status: 'open',
      risk: 'high',
      dueDate: '2025-03-01',
      owner: 'L. Fischer',
      department: 'IT',
      requirementId: '1-1-1',
      requirementTitle: 'Corporate Policy - IFS Food v8',
      createdDate: '2024-12-15'
    },
    {
      id: '5',
      title: 'Complete Pest Control Documentation Review',
      description: 'Review all pest control documentation and ensure compliance with current standards.',
      status: 'done',
      risk: 'low',
      dueDate: '2024-12-20',
      owner: 'S. Wagner',
      department: 'Facilities',
      createdDate: '2024-11-01',
      completedDate: '2024-12-18'
    },
    {
      id: '6',
      title: 'Train Staff on New HACCP Procedures',
      description: 'Conduct training sessions for production staff on updated HACCP procedures and critical control points.',
      status: 'open',
      risk: 'medium',
      dueDate: '2025-01-25',
      owner: 'R. Hoffmann',
      department: 'Training',
      requirementId: '1-2-1',
      requirementTitle: 'HACCP System - IFS Food v8',
      createdDate: '2024-12-05'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      open: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      done: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    };
    return <Badge className={variants[status as keyof typeof variants]}>{status.replace('-', ' ').toUpperCase()}</Badge>;
  };

  const getRiskBadge = (risk: string) => {
    const variants = {
      low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return <Badge className={variants[risk as keyof typeof variants]}>{risk.toUpperCase()}</Badge>;
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredActions = actions.filter(action => {
    const matchesSearch = action.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         action.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         action.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || action.status === statusFilter;
    const matchesRisk = riskFilter === 'all' || action.risk === riskFilter;
    return matchesSearch && matchesStatus && matchesRisk;
  });

  const groupedActions = {
    open: filteredActions.filter(a => a.status === 'open'),
    'in-progress': filteredActions.filter(a => a.status === 'in-progress'),
    done: filteredActions.filter(a => a.status === 'done')
  };

  const handleCreateAction = () => {
    console.log('Create action triggered');
    setShowCreateDialog(true);
  };

  const handleUpdateStatus = (actionId: string, newStatus: string) => {
    console.log(`Update action ${actionId} status to ${newStatus}`);
    // Todo: implement status update
  };

  const handleViewAction = (action: ActionItem) => {
    console.log(`View action ${action.id} triggered`);
    setSelectedAction(action);
  };

  return (
    <div className="space-y-6" data-testid="action-board-main">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Action Items</h2>
          <p className="text-muted-foreground">Track and manage action items across all quality requirements</p>
        </div>
        {role !== 'viewer' && (
          <Button onClick={handleCreateAction} data-testid="button-create-action">
            <Plus className="mr-2 h-4 w-4" />
            New Action
          </Button>
        )}
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-red-600 mr-3" />
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">Open Actions</p>
                <p className="text-2xl font-bold">{actions.filter(a => a.status === 'open').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-blue-600 mr-3" />
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">In Progress</p>
                <p className="text-2xl font-bold">{actions.filter(a => a.status === 'in-progress').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <CheckCircle2 className="h-8 w-8 text-green-600 mr-3" />
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">Completed</p>
                <p className="text-2xl font-bold">{actions.filter(a => a.status === 'done').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <Target className="h-8 w-8 text-orange-600 mr-3" />
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">High Risk</p>
                <p className="text-2xl font-bold text-red-600">
                  {actions.filter(a => a.risk === 'high' && a.status !== 'done').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search actions, owners, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-actions"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]" data-testid="select-status-filter">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-[180px]" data-testid="select-risk-filter">
                <SelectValue placeholder="Filter by risk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {Object.entries(groupedActions).map(([status, statusActions]) => (
          <Card key={status} className="flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center space-x-2">
                  {getStatusIcon(status)}
                  <span className="capitalize">{status.replace('-', ' ')}</span>
                </CardTitle>
                <Badge variant="secondary">{statusActions.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-3">
                {statusActions.map((action) => (
                  <Card 
                    key={action.id} 
                    className="hover-elevate cursor-pointer" 
                    onClick={() => handleViewAction(action)}
                    data-testid={`action-card-${action.id}`}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-medium leading-tight">{action.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {action.description}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getRiskBadge(action.risk)}
                            {isOverdue(action.dueDate) && action.status !== 'done' && (
                              <Badge variant="destructive" className="text-xs">OVERDUE</Badge>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2 text-xs">
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <User className="h-3 w-3" />
                            <span>{action.owner}</span>
                            <span>•</span>
                            <span>{action.department}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>Due: {action.dueDate}</span>
                            {action.status !== 'done' && (
                              <span className={`font-medium ${isOverdue(action.dueDate) ? 'text-red-600' : getDaysUntilDue(action.dueDate) <= 7 ? 'text-orange-600' : ''}`}>
                                ({getDaysUntilDue(action.dueDate)} days)
                              </span>
                            )}
                          </div>

                          {action.requirementTitle && (
                            <div className="flex items-center space-x-2 text-muted-foreground">
                              <Target className="h-3 w-3" />
                              <span className="truncate">{action.requirementTitle}</span>
                            </div>
                          )}
                        </div>

                        {role !== 'viewer' && action.status !== 'done' && (
                          <div className="pt-2 border-t">
                            <div className="flex space-x-2">
                              {action.status === 'open' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-xs h-6"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateStatus(action.id, 'in-progress');
                                  }}
                                  data-testid={`button-start-${action.id}`}
                                >
                                  Start
                                </Button>
                              )}
                              {action.status === 'in-progress' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-xs h-6"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateStatus(action.id, 'done');
                                  }}
                                  data-testid={`button-complete-${action.id}`}
                                >
                                  Complete
                                </Button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {statusActions.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">No {status.replace('-', ' ')} actions</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Action Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Action Item</DialogTitle>
            <DialogDescription>
              Add a new action item to track important tasks and improvements.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="action-title">Title</Label>
              <Input 
                id="action-title" 
                placeholder="Enter action title"
                data-testid="input-action-title"
              />
            </div>
            <div>
              <Label htmlFor="action-description">Description</Label>
              <Textarea 
                id="action-description" 
                placeholder="Describe what needs to be done"
                data-testid="textarea-action-description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="action-risk">Risk Level</Label>
                <Select>
                  <SelectTrigger data-testid="select-action-risk">
                    <SelectValue placeholder="Select risk" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="action-due">Due Date</Label>
                <Input 
                  id="action-due" 
                  type="date"
                  data-testid="input-action-due"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={() => setShowCreateDialog(false)}
                data-testid="button-cancel-action"
              >
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  console.log('Create action submitted');
                  setShowCreateDialog(false);
                }}
                data-testid="button-save-action"
              >
                Create Action
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Action Dialog */}
      {selectedAction && (
        <Dialog open={!!selectedAction} onOpenChange={() => setSelectedAction(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedAction.title}</DialogTitle>
              <DialogDescription>
                Action details and progress tracking
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Status</h4>
                  {getStatusBadge(selectedAction.status)}
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Risk Level</h4>
                  {getRiskBadge(selectedAction.risk)}
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Owner</h4>
                  <p className="text-sm">{selectedAction.owner}</p>
                  <p className="text-xs text-muted-foreground">{selectedAction.department}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Due Date</h4>
                  <p className="text-sm">{selectedAction.dueDate}</p>
                  {selectedAction.status !== 'done' && (
                    <p className={`text-xs ${isOverdue(selectedAction.dueDate) ? 'text-red-600' : 'text-muted-foreground'}`}>
                      {getDaysUntilDue(selectedAction.dueDate)} days remaining
                    </p>
                  )}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedAction.description}</p>
              </div>
              {selectedAction.requirementTitle && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Related Requirement</h4>
                  <p className="text-sm">{selectedAction.requirementTitle}</p>
                </div>
              )}
              <div>
                <h4 className="text-sm font-medium mb-2">Timeline</h4>
                <div className="space-y-1 text-sm">
                  <p>Created: {selectedAction.createdDate}</p>
                  {selectedAction.completedDate && (
                    <p>Completed: {selectedAction.completedDate}</p>
                  )}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}