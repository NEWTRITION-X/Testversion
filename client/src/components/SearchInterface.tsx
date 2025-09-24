import { useState } from 'react';
import { Search, Filter, FileText, Users, Scale, CheckSquare, BookOpen, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface SearchInterfaceProps {
  role: 'admin' | 'editor' | 'viewer';
}

interface SearchResult {
  id: string;
  title: string;
  type: 'requirement' | 'document' | 'customer-requirement' | 'regulation' | 'action';
  snippet: string;
  relevance: number;
  metadata: {
    [key: string]: string;
  };
}

export default function SearchInterface({ role }: SearchInterfaceProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilters, setTypeFilters] = useState<string[]>([]);
  const [ownerFilter, setOwnerFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Todo: replace with real search API
  const mockSearchResults: SearchResult[] = [
    {
      id: '1',
      title: 'HACCP System Implementation',
      type: 'requirement',
      snippet: 'A HACCP system shall be implemented according to Codex Alimentarius principles including hazard analysis, critical control points...',
      relevance: 95,
      metadata: {
        standard: 'IFS Food v8',
        code: '2.1.1',
        criticality: 'Mandatory',
        owner: 'K. Weber'
      }
    },
    {
      id: '2',
      title: 'SOP Allergen Management',
      type: 'document',
      snippet: 'Standard Operating Procedure for managing allergens in food production including identification, segregation, and labeling...',
      relevance: 88,
      metadata: {
        docNumber: 'SOP-AL-001',
        status: 'Approved',
        owner: 'M. Schmidt',
        version: '2.1'
      }
    },
    {
      id: '3',
      title: 'Update CCP Monitoring Records',
      type: 'action',
      snippet: 'Critical Control Point monitoring records need to be updated according to new HACCP plan requirements...',
      relevance: 82,
      metadata: {
        status: 'Open',
        risk: 'High',
        owner: 'K. Weber',
        dueDate: '2025-01-20'
      }
    },
    {
      id: '4',
      title: 'EU Regulation 852/2004',
      type: 'regulation',
      snippet: 'Regulation on the hygiene of foodstuffs. Requirements for food business operators to ensure food safety...',
      relevance: 78,
      metadata: {
        region: 'EU',
        citation: 'EU 852/2004',
        validFrom: '2004-04-29'
      }
    },
    {
      id: '5',
      title: 'REWE Labeling Requirements',
      type: 'customer-requirement',
      snippet: 'Specific labeling requirements for products sold through REWE retail chain including allergen declaration...',
      relevance: 75,
      metadata: {
        customer: 'REWE',
        reference: 'RA-2024-001',
        validUntil: '2025-12-31'
      }
    }
  ];

  const typeOptions = [
    { value: 'requirement', label: 'Requirements', icon: BookOpen },
    { value: 'document', label: 'Documents', icon: FileText },
    { value: 'action', label: 'Actions', icon: CheckSquare },
    { value: 'customer-requirement', label: 'Customer Req.', icon: Users },
    { value: 'regulation', label: 'Regulations', icon: Scale }
  ];

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;

    setIsSearching(true);
    console.log('Searching for:', searchTerm);
    
    // Todo: implement actual search API call
    setTimeout(() => {
      setSearchResults(mockSearchResults);
      setIsSearching(false);
    }, 500);
  };

  const handleTypeFilterChange = (type: string, checked: boolean) => {
    if (checked) {
      setTypeFilters([...typeFilters, type]);
    } else {
      setTypeFilters(typeFilters.filter(t => t !== type));
    }
  };

  const clearFilters = () => {
    setTypeFilters([]);
    setOwnerFilter('');
    setStatusFilter('');
  };

  const getTypeIcon = (type: string) => {
    const typeOption = typeOptions.find(opt => opt.value === type);
    if (!typeOption) return FileText;
    return typeOption.icon;
  };

  const getTypeBadge = (type: string) => {
    const colors = {
      'requirement': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'document': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'action': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      'customer-requirement': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      'regulation': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    
    const typeOption = typeOptions.find(opt => opt.value === type);
    return (
      <Badge className={colors[type as keyof typeof colors]}>
        {typeOption?.label || type}
      </Badge>
    );
  };

  const handleResultClick = (result: SearchResult) => {
    console.log(`Navigate to ${result.type}:`, result.id);
    // Todo: implement navigation to specific result
  };

  const filteredResults = searchResults.filter(result => {
    if (typeFilters.length > 0 && !typeFilters.includes(result.type)) {
      return false;
    }
    if (ownerFilter && !result.metadata.owner?.toLowerCase().includes(ownerFilter.toLowerCase())) {
      return false;
    }
    if (statusFilter && result.metadata.status !== statusFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6" data-testid="search-interface-main">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Global Search</h2>
          <p className="text-muted-foreground">Search across all requirements, documents, actions, and regulations</p>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex space-x-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for requirements, documents, actions, regulations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
                data-testid="input-global-search"
              />
            </div>
            <Button onClick={handleSearch} disabled={isSearching} data-testid="button-search">
              <Search className="mr-2 h-4 w-4" />
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setShowFilters(!showFilters)}
              data-testid="button-toggle-filters"
            >
              <Filter className="mr-2 h-4 w-4" />
              Filters
              {(typeFilters.length > 0 || ownerFilter || statusFilter) && (
                <Badge variant="secondary" className="ml-2 px-1">
                  {typeFilters.length + (ownerFilter ? 1 : 0) + (statusFilter ? 1 : 0)}
                </Badge>
              )}
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-medium mb-3">Content Types</h4>
                  <div className="space-y-3">
                    {typeOptions.map((type) => (
                      <div key={type.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`type-${type.value}`}
                          checked={typeFilters.includes(type.value)}
                          onCheckedChange={(checked) => 
                            handleTypeFilterChange(type.value, checked as boolean)
                          }
                          data-testid={`checkbox-type-${type.value}`}
                        />
                        <label 
                          htmlFor={`type-${type.value}`}
                          className="text-sm flex items-center space-x-2 cursor-pointer"
                        >
                          <type.icon className="h-4 w-4" />
                          <span>{type.label}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3">Owner</h4>
                  <Input
                    placeholder="Filter by owner name"
                    value={ownerFilter}
                    onChange={(e) => setOwnerFilter(e.target.value)}
                    data-testid="input-owner-filter"
                  />
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3">Status</h4>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger data-testid="select-status-filter">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Status</SelectItem>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Approved">Approved</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <Button variant="outline" onClick={clearFilters} data-testid="button-clear-filters">
                  <X className="mr-2 h-4 w-4" />
                  Clear Filters
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Search Results ({filteredResults.length})</CardTitle>
            <CardDescription>
              Found {filteredResults.length} results matching your search criteria
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredResults.map((result) => {
                const IconComponent = getTypeIcon(result.type);
                return (
                  <div
                    key={result.id}
                    className="p-4 border border-border rounded-lg hover-elevate cursor-pointer transition-colors"
                    onClick={() => handleResultClick(result)}
                    data-testid={`search-result-${result.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center space-x-3">
                          <IconComponent className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <h3 className="font-medium text-sm">{result.title}</h3>
                          {getTypeBadge(result.type)}
                          <Badge variant="outline" className="text-xs">
                            {result.relevance}% match
                          </Badge>
                        </div>
                        
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {result.snippet}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 text-xs">
                          {Object.entries(result.metadata).map(([key, value]) => (
                            <div key={key} className="flex items-center space-x-1 text-muted-foreground">
                              <span className="font-medium capitalize">{key}:</span>
                              <span>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {searchTerm && searchResults.length === 0 && !isSearching && (
        <Card>
          <CardContent className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No results found</h3>
            <p className="text-muted-foreground">
              Try different keywords or adjust your filters
            </p>
          </CardContent>
        </Card>
      )}

      {/* Initial State */}
      {!searchTerm && searchResults.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">Start Your Search</h3>
            <p className="text-muted-foreground mb-4">
              Enter keywords to search across all your quality management content
            </p>
            <div className="flex justify-center space-x-2">
              <Badge variant="outline">Requirements</Badge>
              <Badge variant="outline">Documents</Badge>
              <Badge variant="outline">Actions</Badge>
              <Badge variant="outline">Regulations</Badge>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}