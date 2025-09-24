import { useState } from 'react';
import { ChevronRight, ChevronDown, Plus, ExternalLink, FileText, CheckCircle2, AlertTriangle, Clock, Scale, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';

interface StandardsMatrixProps {
  role: 'admin' | 'editor' | 'viewer';
}

interface Requirement {
  id: string;
  code: string;
  title: string;
  description: string;
  criticality: 'mandatory' | 'nice-to-have';
  auditHint: string;
  complianceScore: number;
  evidences: Evidence[];
  actions: Action[];
  mappings: Mapping[];
}

interface Evidence {
  id: string;
  type: 'document' | 'external-link';
  title: string;
  status: 'current' | 'outdated' | 'missing';
  link?: string;
}

interface Action {
  id: string;
  title: string;
  status: 'open' | 'in-progress' | 'done';
  risk: 'low' | 'medium' | 'high';
  dueDate: string;
  owner: string;
}

interface Mapping {
  id: string;
  type: 'customer' | 'regulation';
  title: string;
  reference: string;
}

interface Section {
  id: string;
  code: string;
  title: string;
  requirements: Requirement[];
  expanded: boolean;
}

interface Standard {
  id: string;
  name: string;
  version: string;
  publisher: string;
  sections: Section[];
  expanded: boolean;
}

export default function StandardsMatrix({ role }: StandardsMatrixProps) {
  // Todo: replace with real data from API
  const [standards, setStandards] = useState<Standard[]>([
    {
      id: '1',
      name: 'IFS Food',
      version: 'v8',
      publisher: 'IFS Management',
      expanded: true,
      sections: [
        {
          id: '1-1',
          code: '1',
          title: 'Senior Management Responsibility',
          expanded: false,
          requirements: [
            {
              id: '1-1-1',
              code: '1.1.1',
              title: 'Corporate Policy',
              description: 'The company shall have a corporate policy which includes food safety, quality, and legality.',
              criticality: 'mandatory',
              auditHint: 'Check for written policy document, management signature, communication evidence',
              complianceScore: 85,
              evidences: [
                { id: 'e1', type: 'document', title: 'Corporate Quality Policy v2.1', status: 'current' },
                { id: 'e2', type: 'external-link', title: 'Policy Communication Email', status: 'current', link: '#' }
              ],
              actions: [
                { id: 'a1', title: 'Update policy communication', status: 'in-progress', risk: 'low', dueDate: '2025-02-15', owner: 'M. Schmidt' }
              ],
              mappings: [
                { id: 'm1', type: 'regulation', title: 'EU Regulation 178/2002', reference: 'Art. 14' }
              ]
            },
            {
              id: '1-1-2',
              code: '1.1.2',
              title: 'Management Structure',
              description: 'The management structure shall be clearly defined with responsibilities and authorities.',
              criticality: 'mandatory',
              auditHint: 'Verify organizational chart, job descriptions, deputy arrangements',
              complianceScore: 92,
              evidences: [
                { id: 'e3', type: 'document', title: 'Organizational Chart 2024', status: 'current' },
                { id: 'e4', type: 'document', title: 'Management Job Descriptions', status: 'current' }
              ],
              actions: [],
              mappings: []
            }
          ]
        },
        {
          id: '1-2',
          code: '2',
          title: 'Food Safety and Quality Management System',
          expanded: true,
          requirements: [
            {
              id: '1-2-1',
              code: '2.1.1',
              title: 'HACCP System',
              description: 'A HACCP system shall be implemented according to Codex Alimentarius principles.',
              criticality: 'mandatory',
              auditHint: 'Review HACCP plan, CCP monitoring, verification procedures',
              complianceScore: 78,
              evidences: [
                { id: 'e5', type: 'document', title: 'HACCP Plan v3.2', status: 'current' },
                { id: 'e6', type: 'document', title: 'CCP Monitoring Records', status: 'outdated' }
              ],
              actions: [
                { id: 'a2', title: 'Update CCP monitoring records', status: 'open', risk: 'high', dueDate: '2025-01-20', owner: 'K. Weber' },
                { id: 'a3', title: 'HACCP plan review', status: 'in-progress', risk: 'medium', dueDate: '2025-02-01', owner: 'L. Fischer' }
              ],
              mappings: [
                { id: 'm2', type: 'regulation', title: 'EU Regulation 852/2004', reference: 'Art. 5' },
                { id: 'm3', type: 'customer', title: 'REWE Audit Requirements', reference: 'RA-2024-001' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: '2',
      name: 'BRCGS Food Safety',
      version: 'v9',
      publisher: 'BRCGS',
      expanded: false,
      sections: [
        {
          id: '2-1',
          code: '1',
          title: 'Senior Management Commitment',
          expanded: false,
          requirements: [
            {
              id: '2-1-1',
              code: '1.1',
              title: 'Management Commitment and Continual Improvement',
              description: 'Senior management shall demonstrate commitment to food safety and quality.',
              criticality: 'mandatory',
              auditHint: 'Evidence of management review meetings, resource allocation, improvement actions',
              complianceScore: 88,
              evidences: [
                { id: 'e7', type: 'document', title: 'Management Review Minutes Q4-2024', status: 'current' }
              ],
              actions: [],
              mappings: []
            }
          ]
        }
      ]
    }
  ]);

  const [selectedRequirement, setSelectedRequirement] = useState<Requirement | null>(
    standards[0]?.sections[1]?.requirements[0] || null
  );

  const toggleStandard = (standardId: string) => {
    setStandards(prev => prev.map(std => 
      std.id === standardId ? { ...std, expanded: !std.expanded } : std
    ));
  };

  const toggleSection = (standardId: string, sectionId: string) => {
    setStandards(prev => prev.map(std => 
      std.id === standardId ? {
        ...std,
        sections: std.sections.map(sec =>
          sec.id === sectionId ? { ...sec, expanded: !sec.expanded } : sec
        )
      } : std
    ));
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      current: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      outdated: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      missing: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      open: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      done: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    };
    return <Badge className={variants[status as keyof typeof variants]}>{status.toUpperCase()}</Badge>;
  };

  const getRiskBadge = (risk: string) => {
    const variants = {
      low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return <Badge className={variants[risk as keyof typeof variants]}>{risk.toUpperCase()}</Badge>;
  };

  return (
    <div className="flex h-full" data-testid="standards-matrix-main">
      {/* Left Panel - Standards Tree */}
      <div className="w-1/2 border-r border-border overflow-auto">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Standards & Requirements</h2>
            {role !== 'viewer' && (
              <Button size="sm" data-testid="button-add-standard">
                <Plus className="h-4 w-4 mr-2" />
                Add Standard
              </Button>
            )}
          </div>
        </div>

        <div className="p-4 space-y-2">
          {standards.map((standard) => (
            <div key={standard.id} className="space-y-1">
              <div
                className="flex items-center space-x-2 p-2 hover-elevate rounded-md cursor-pointer"
                onClick={() => toggleStandard(standard.id)}
                data-testid={`standard-${standard.id}`}
              >
                {standard.expanded ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
                <div className="flex-1">
                  <div className="font-medium">{standard.name} {standard.version}</div>
                  <div className="text-sm text-muted-foreground">{standard.publisher}</div>
                </div>
              </div>

              {standard.expanded && (
                <div className="ml-6 space-y-1">
                  {standard.sections.map((section) => (
                    <div key={section.id} className="space-y-1">
                      <div
                        className="flex items-center space-x-2 p-2 hover-elevate rounded-md cursor-pointer"
                        onClick={() => toggleSection(standard.id, section.id)}
                        data-testid={`section-${section.id}`}
                      >
                        {section.expanded ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                        <div className="flex-1">
                          <div className="font-medium text-sm">{section.code}. {section.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {section.requirements.length} requirements
                          </div>
                        </div>
                      </div>

                      {section.expanded && (
                        <div className="ml-6 space-y-1">
                          {section.requirements.map((req) => (
                            <div
                              key={req.id}
                              className={`p-2 rounded-md cursor-pointer transition-colors ${
                                selectedRequirement?.id === req.id
                                  ? 'bg-primary/10 border border-primary/20'
                                  : 'hover-elevate'
                              }`}
                              onClick={() => setSelectedRequirement(req)}
                              data-testid={`requirement-${req.id}`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="text-sm font-medium">{req.code} {req.title}</div>
                                  <div className="flex items-center space-x-2 mt-1">
                                    <Badge variant={req.criticality === 'mandatory' ? 'destructive' : 'secondary'}>
                                      {req.criticality}
                                    </Badge>
                                    <Progress value={req.complianceScore} className="w-16 h-2" />
                                    <span className="text-xs text-muted-foreground">{req.complianceScore}%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Requirement Details */}
      <div className="flex-1 overflow-auto">
        {selectedRequirement ? (
          <div className="p-6 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{selectedRequirement.code} {selectedRequirement.title}</h3>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge variant={selectedRequirement.criticality === 'mandatory' ? 'destructive' : 'secondary'}>
                    {selectedRequirement.criticality}
                  </Badge>
                  <div className="flex items-center space-x-2">
                    <Progress value={selectedRequirement.complianceScore} className="w-32" />
                    <span className="text-sm font-medium">{selectedRequirement.complianceScore}%</span>
                  </div>
                </div>
              </div>
              {role !== 'viewer' && (
                <Button size="sm" data-testid="button-edit-requirement">
                  Edit Requirement
                </Button>
              )}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Description & Audit Hints</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedRequirement.description}</p>
                </div>
                <Separator />
                <div>
                  <h4 className="text-sm font-medium mb-2">Audit Hints</h4>
                  <p className="text-sm text-muted-foreground">{selectedRequirement.auditHint}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Evidence ({selectedRequirement.evidences.length})</CardTitle>
                  {role !== 'viewer' && (
                    <Button size="sm" variant="outline" data-testid="button-add-evidence">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Evidence
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedRequirement.evidences.map((evidence) => (
                    <div key={evidence.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {evidence.type === 'document' ? (
                          <FileText className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        )}
                        <div>
                          <div className="text-sm font-medium">{evidence.title}</div>
                          <div className="text-xs text-muted-foreground capitalize">{evidence.type}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(evidence.status)}
                        <Button size="sm" variant="ghost" data-testid={`button-view-evidence-${evidence.id}`}>
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                  {selectedRequirement.evidences.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No evidence linked to this requirement
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Action Items ({selectedRequirement.actions.length})</CardTitle>
                  {role !== 'viewer' && (
                    <Button size="sm" variant="outline" data-testid="button-add-action">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Action
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedRequirement.actions.map((action) => (
                    <div key={action.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {action.status === 'done' ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : action.status === 'in-progress' ? (
                          <Clock className="h-4 w-4 text-blue-600" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                        )}
                        <div className="flex-1">
                          <div className="text-sm font-medium">{action.title}</div>
                          <div className="text-xs text-muted-foreground">
                            Owner: {action.owner} • Due: {action.dueDate}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(action.status)}
                        {getRiskBadge(action.risk)}
                        {role !== 'viewer' && (
                          <Button size="sm" variant="ghost" data-testid={`button-edit-action-${action.id}`}>
                            Edit
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                  {selectedRequirement.actions.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No actions defined for this requirement
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {selectedRequirement.mappings.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Mappings ({selectedRequirement.mappings.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedRequirement.mappings.map((mapping) => (
                      <div key={mapping.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Scale className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="text-sm font-medium">{mapping.title}</div>
                            <div className="text-xs text-muted-foreground">
                              {mapping.type} • {mapping.reference}
                            </div>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost" data-testid={`button-view-mapping-${mapping.id}`}>
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select a requirement to view details</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}