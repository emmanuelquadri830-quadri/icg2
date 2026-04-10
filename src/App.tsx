import { useState } from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/src/components/AppSidebar";
import { Dashboard } from "@/src/components/Dashboard";
import { Entities } from "@/src/components/Entities";
import { Documents } from "@/src/components/Documents";
import { AccessControl } from "@/src/components/AccessControl";
import { View } from "@/src/types";
import { Bell, Search, User, Settings as SettingsIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'entities':
        return <Entities />;
      case 'documents':
        return <Documents />;
      case 'access-control':
        return <AccessControl />;
      case 'settings':
        return (
          <div className="p-8 flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="p-4 bg-muted rounded-full">
              <SettingsIcon className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold">System Settings</h2>
            <p className="text-muted-foreground max-w-md">
              Configure global platform settings, notification preferences, and integration endpoints.
            </p>
            <Button variant="outline">Open Settings Panel</Button>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <TooltipProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background text-foreground font-sans antialiased">
          <AppSidebar currentView={currentView} onViewChange={setCurrentView} />
          <SidebarInset className="flex flex-col">
            <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border/50 bg-background/80 backdrop-blur-md px-6">
              <SidebarTrigger />
              <div className="flex-1 flex items-center gap-4">
                <div className="relative max-w-md w-full hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search platform..." 
                    className="pl-9 bg-muted/50 border-none focus-visible:ring-1" 
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-background" />
                </Button>
                <div className="h-8 w-[1px] bg-border/50 mx-2" />
                <Button variant="ghost" className="gap-2 px-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                    EQ
                  </div>
                  <span className="text-sm font-medium hidden sm:inline-block">Emmanuel Q.</span>
                </Button>
              </div>
            </header>
            <main className="flex-1 overflow-auto">
              {renderView()}
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}
