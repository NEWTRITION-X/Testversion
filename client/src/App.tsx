import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import Dashboard from "@/components/Dashboard";
import StandardsMatrix from "@/components/StandardsMatrix";
import DocumentManagement from "@/components/DocumentManagement";
import ActionBoard from "@/components/ActionBoard";
import SearchInterface from "@/components/SearchInterface";
import ThemeToggle from "@/components/ThemeToggle";
import NotFound from "@/pages/not-found";

function Router() {
  // Todo: replace with real user role from authentication
  const userRole = 'admin' as const;

  return (
    <Switch>
      <Route path="/" component={() => <Dashboard role={userRole} />} />
      <Route path="/standards" component={() => <StandardsMatrix role={userRole} />} />
      <Route path="/documents" component={() => <DocumentManagement role={userRole} />} />
      <Route path="/actions" component={() => <ActionBoard role={userRole} />} />
      <Route path="/search" component={() => <SearchInterface role={userRole} />} />
      {/* Todo: Add remaining routes for customers, regulations, reports, calendar, admin */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Custom sidebar width for quality management application
  const style = {
    "--sidebar-width": "20rem",       // 320px for better content
    "--sidebar-width-icon": "4rem",   // default icon width
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar role="admin" />
            <div className="flex flex-col flex-1">
              <header className="flex items-center justify-between p-4 border-b border-border bg-background">
                <div className="flex items-center space-x-4">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <div>
                    <h1 className="text-lg font-semibold">FoodStandards Hub</h1>
                    <p className="text-sm text-muted-foreground">Quality Management System</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-muted-foreground">
                    Welcome, <span className="font-medium">Max Mustermann</span>
                  </div>
                  <ThemeToggle />
                </div>
              </header>
              <main className="flex-1 overflow-auto p-6">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;