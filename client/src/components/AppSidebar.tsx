import { 
  Building2, 
  FileText, 
  Users, 
  CheckSquare, 
  AlertCircle,
  Scale,
  BarChart3,
  Settings,
  BookOpen,
  UserCheck,
  Search,
  Download,
  Calendar
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { useLocation } from 'wouter';

interface AppSidebarProps {
  role: 'admin' | 'editor' | 'viewer';
}

export default function AppSidebar({ role }: AppSidebarProps) {
  const [location] = useLocation();

  const navigationItems = [
    {
      title: 'Dashboard',
      url: '/',
      icon: BarChart3,
      badge: null,
      roles: ['admin', 'editor', 'viewer']
    },
    {
      title: 'Standards & Matrix',
      url: '/standards',
      icon: BookOpen,
      badge: '5',
      roles: ['admin', 'editor', 'viewer']
    },
    {
      title: 'Documents',
      url: '/documents',
      icon: FileText,
      badge: '23',
      roles: ['admin', 'editor', 'viewer']
    },
    {
      title: 'Action Items',
      url: '/actions',
      icon: CheckSquare,
      badge: '12',
      roles: ['admin', 'editor', 'viewer']
    },
    {
      title: 'Customer Requirements',
      url: '/customers',
      icon: Users,
      badge: null,
      roles: ['admin', 'editor', 'viewer']
    },
    {
      title: 'Legal & Regulations',
      url: '/regulations',
      icon: Scale,
      badge: '2',
      roles: ['admin', 'editor', 'viewer']
    }
  ];

  const toolsItems = [
    {
      title: 'Search',
      url: '/search',
      icon: Search,
      roles: ['admin', 'editor', 'viewer']
    },
    {
      title: 'Reports & Export',
      url: '/reports',
      icon: Download,
      roles: ['admin', 'editor', 'viewer']
    },
    {
      title: 'Calendar',
      url: '/calendar',
      icon: Calendar,
      roles: ['admin', 'editor', 'viewer']
    }
  ];

  const adminItems = [
    {
      title: 'User Management',
      url: '/admin/users',
      icon: UserCheck,
      roles: ['admin']
    },
    {
      title: 'System Settings',
      url: '/admin/settings',
      icon: Settings,
      roles: ['admin']
    }
  ];

  const isActive = (path: string) => {
    if (path === '/' && location === '/') return true;
    if (path !== '/' && location.startsWith(path)) return true;
    return false;
  };

  const handleNavigation = (url: string) => {
    console.log(`Navigation to ${url} triggered`);
    // In a real app, this would use wouter's useLocation
  };

  const filteredNavigation = navigationItems.filter(item => item.roles.includes(role));
  const filteredTools = toolsItems.filter(item => item.roles.includes(role));
  const filteredAdmin = adminItems.filter(item => item.roles.includes(role));

  return (
    <Sidebar data-testid="app-sidebar">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center space-x-2 px-4 py-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">FoodStandards Hub</span>
            <span className="text-xs text-muted-foreground">Quality Management</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredNavigation.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => handleNavigation(item.url)}
                    isActive={isActive(item.url)}
                    data-testid={`nav-${item.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                    {item.badge && (
                      <Badge 
                        variant="secondary" 
                        className="ml-auto text-xs px-1.5 py-0.5"
                        data-testid={`badge-${item.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredTools.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => handleNavigation(item.url)}
                    isActive={isActive(item.url)}
                    data-testid={`nav-${item.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {filteredAdmin.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Administration</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredAdmin.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      onClick={() => handleNavigation(item.url)}
                      isActive={isActive(item.url)}
                      data-testid={`nav-${item.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* User Status */}
        <div className="mt-auto px-4 py-3 border-t border-sidebar-border">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-full">
              <UserCheck className="h-4 w-4" />
            </div>
            <div className="flex flex-col flex-1">
              <span className="text-sm font-medium">Max Mustermann</span>
              <div className="flex items-center space-x-2">
                <Badge 
                  variant="outline" 
                  className="text-xs"
                  data-testid="user-role-badge"
                >
                  {role.toUpperCase()}
                </Badge>
                <span className="text-xs text-muted-foreground">QA Department</span>
              </div>
            </div>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}