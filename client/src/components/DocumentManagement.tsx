import { useState } from 'react';
import { Plus, Search, Filter, Download, Eye, Edit, Clock, User, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface DocumentManagementProps {
  role: 'admin' | 'editor' | 'viewer';
}

interface Document {
  id: string;
  title: string;
  docNumber: string;
  status: 'draft' | 'review' | 'approved' | 'archived';
  validFrom: string;
  validTo: string;
  reviewInterval: number;
  owner: string;
  currentVersion: string;
  lastModified: string;
  type: string;
}

export default function DocumentManagement({ role }: DocumentManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  // Todo: replace with real data from API
  const documents: Document[] = [
    {
      id: '1',
      title: 'SOP Allergen Management',
      docNumber: 'SOP-AL-001',
      status: 'approved',
      validFrom: '2024-01-15',
      validTo: '2025-01-15',
      reviewInterval: 12,
      owner: 'M. Schmidt',
      currentVersion: '2.1',
      lastModified: '2024-12-10',
      type: 'Standard Operating Procedure'
    },
    {
      id: '2',
      title: 'Cleaning and Sanitization Plan',
      docNumber: 'PLAN-CS-002',
      status: 'review',
      validFrom: '2024-06-01',
      validTo: '2025-06-01',
      reviewInterval: 6,
      owner: 'K. Weber',
      currentVersion: '1.3',
      lastModified: '2024-12-20',
      type: 'Operational Plan'
    },
    {
      id: '3',
      title: 'Traceability Procedure',
      docNumber: 'PROC-TR-003',
      status: 'approved',
      validFrom: '2024-03-01',
      validTo: '2025-03-01',
      reviewInterval: 12,
      owner: 'L. Fischer',
      currentVersion: '3.0',
      lastModified: '2024-11-25',
      type: 'Procedure'
    },
    {
      id: '4',
      title: 'HACCP Plan Manufacturing Line 1',
      docNumber: 'HACCP-ML1-004',
      status: 'draft',
      validFrom: '2025-01-01',
      validTo: '2026-01-01',
      reviewInterval: 12,
      owner: 'R. Hoffmann',
      currentVersion: '4.0-draft',
      lastModified: '2024-12-22',
      type: 'HACCP Plan'
    },
    {
      id: '5',
      title: 'Pest Control Management',
      docNumber: 'SOP-PC-005',
      status: 'approved',
      validFrom: '2024-08-15',
      validTo: '2025-08-15',
      reviewInterval: 12,
      owner: 'S. Wagner',
      currentVersion: '1.2',
      lastModified: '2024-10-30',
      type: 'Standard Operating Procedure'
    },
    {
      id: '6',
      title: 'Supplier Approval Process',
      docNumber: 'PROC-SA-006',
      status: 'archived',
      validFrom: '2023-01-01',
      validTo: '2024-01-01',
      reviewInterval: 12,
      owner: 'T. Mueller',
      currentVersion: '2.3',
      lastModified: '2023-12-15',
      type: 'Procedure'
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      draft: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
      review: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      approved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      archived: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return <Badge className={variants[status as keyof typeof variants]}>{status.toUpperCase()}</Badge>;
  };

  const isExpiringSoon = (validTo: string) => {
    const expiryDate = new Date(validTo);
    const today = new Date();
    const daysDiff = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return daysDiff <= 60 && daysDiff > 0;
  };

  const isExpired = (validTo: string) => {
    const expiryDate = new Date(validTo);
    const today = new Date();
    return expiryDate < today;
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.docNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUploadDocument = () => {
    console.log('Upload document triggered');
    // Todo: implement document upload
  };

  const handleEditDocument = (docId: string) => {
    console.log(`Edit document ${docId} triggered`);
    // Todo: implement document editing
  };

  const handleViewDocument = (doc: Document) => {
    console.log(`View document ${doc.id} triggered`);
    setSelectedDocument(doc);
  };

  return (
    <div className="space-y-6" data-testid="document-management-main">
      {/* Header with Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Document Management</h2>
          <p className="text-muted-foreground">Manage your quality documents with version control and approval workflows</p>
        </div>
        {role !== 'viewer' && (
          <Button onClick={handleUploadDocument} data-testid="button-upload-document">
            <Plus className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search documents, numbers, or owners..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-documents"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[200px]" data-testid="select-status-filter">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="review">Review</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle>Documents ({filteredDocuments.length})</CardTitle>
          <CardDescription>
            All quality management documents with current status and review dates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Validity</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow key={doc.id} data-testid={`document-row-${doc.id}`}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{doc.title}</div>
                      <div className="text-sm text-muted-foreground flex items-center">
                        <span className="font-mono">{doc.docNumber}</span>
                        <span className="mx-2">•</span>
                        <span>{doc.type}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(doc.status)}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm">
                        {doc.validFrom} → {doc.validTo}
                      </div>
                      <div className="flex items-center space-x-2">
                        {isExpired(doc.validTo) && (
                          <Badge variant="destructive" className="text-xs">EXPIRED</Badge>
                        )}
                        {isExpiringSoon(doc.validTo) && !isExpired(doc.validTo) && (
                          <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800">
                            EXPIRES SOON
                          </Badge>
                        )}
                        <span className="text-xs text-muted-foreground">
                          Review: {doc.reviewInterval}m
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{doc.owner}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono">{doc.currentVersion}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{doc.lastModified}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleViewDocument(doc)}
                            data-testid={`button-view-${doc.id}`}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{selectedDocument?.title}</DialogTitle>
                            <DialogDescription>
                              Document Number: {selectedDocument?.docNumber}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="text-sm font-medium mb-2">Current Status</h4>
                                {selectedDocument && getStatusBadge(selectedDocument.status)}
                              </div>
                              <div>
                                <h4 className="text-sm font-medium mb-2">Current Version</h4>
                                <Badge variant="outline" className="font-mono">
                                  {selectedDocument?.currentVersion}
                                </Badge>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium mb-2">Owner</h4>
                                <p className="text-sm">{selectedDocument?.owner}</p>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium mb-2">Document Type</h4>
                                <p className="text-sm">{selectedDocument?.type}</p>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium mb-2">Validity Period</h4>
                              <p className="text-sm">
                                From {selectedDocument?.validFrom} to {selectedDocument?.validTo}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium mb-2">Version History</h4>
                              <div className="space-y-2 max-h-32 overflow-y-auto">
                                <div className="text-sm p-2 bg-muted/50 rounded">
                                  <div className="flex justify-between items-center">
                                    <span className="font-mono">v{selectedDocument?.currentVersion}</span>
                                    <span className="text-xs text-muted-foreground">
                                      {selectedDocument?.lastModified}
                                    </span>
                                  </div>
                                  <p className="text-xs text-muted-foreground mt-1">Current version</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      {role !== 'viewer' && (
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleEditDocument(doc.id)}
                          data-testid={`button-edit-${doc.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="ghost"
                        data-testid={`button-download-${doc.id}`}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">Total Documents</p>
                <p className="text-2xl font-bold">{documents.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {documents.filter(d => d.status === 'review').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">Expiring Soon</p>
                <p className="text-2xl font-bold text-orange-600">
                  {documents.filter(d => isExpiringSoon(d.validTo)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">Expired</p>
                <p className="text-2xl font-bold text-red-600">
                  {documents.filter(d => isExpired(d.validTo)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}