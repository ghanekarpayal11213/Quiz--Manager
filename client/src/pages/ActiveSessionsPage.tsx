import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LiveSessionControl } from "@/components/LiveSessionControl";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ActiveSessionsPage() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between gap-4 p-4 border-b flex-wrap">
            <SidebarTrigger data-testid="button-sidebar-toggle-sessions" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-6xl mx-auto space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold">Active Quiz Session</h1>
                <p className="text-muted-foreground">
                  Control the quiz flow and monitor live results
                </p>
              </div>

              <Tabs defaultValue="control">
                <TabsList>
                  <TabsTrigger value="control" data-testid="tab-control">
                    Session Control
                  </TabsTrigger>
                  <TabsTrigger value="results" data-testid="tab-results">
                    Live Results
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="control" className="mt-6">
                  <LiveSessionControl
                    quizTitle="JavaScript Fundamentals"
                    totalQuestions={10}
                  />
                </TabsContent>
                <TabsContent value="results" className="mt-6">
                  <ResultsDashboard />
                </TabsContent>
              </Tabs>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
