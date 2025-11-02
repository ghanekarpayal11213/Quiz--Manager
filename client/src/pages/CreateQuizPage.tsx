import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { QuizBuilder } from "@/components/QuizBuilder";

export default function CreateQuizPage() {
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
            <SidebarTrigger data-testid="button-sidebar-toggle-create" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-4xl mx-auto space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold">Create New Quiz</h1>
                <p className="text-muted-foreground">
                  Build an engaging quiz for your participants
                </p>
              </div>
              <QuizBuilder />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
