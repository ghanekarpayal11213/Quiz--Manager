import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Play, BookOpen, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  const stats = [
    { label: "Total Quizzes", value: "12", icon: BookOpen, testId: "text-total-quizzes" },
    { label: "Active Sessions", value: "3", icon: Play, testId: "text-active-sessions" },
    { label: "Total Participants", value: "248", icon: TrendingUp, testId: "text-dashboard-participants" },
  ];

  const recentQuizzes = [
    { id: 1, title: "JavaScript Fundamentals", participants: 45, status: "completed" },
    { id: 2, title: "React Hooks Quiz", participants: 32, status: "active" },
    { id: 3, title: "CSS Basics", participants: 28, status: "completed" },
  ];

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between gap-4 p-4 border-b flex-wrap">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="font-display text-3xl font-bold">Dashboard</h1>
                  <p className="text-muted-foreground">
                    Welcome back! Here's your quiz overview.
                  </p>
                </div>
                <Link href="/admin/create">
                  <Button data-testid="button-create-new-quiz">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Quiz
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                  <Card key={stat.label}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-md bg-primary/10">
                          <stat.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                          <p className="text-3xl font-bold" data-testid={stat.testId}>
                            {stat.value}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Quizzes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentQuizzes.map((quiz) => (
                      <div
                        key={quiz.id}
                        className="flex items-center justify-between gap-4 p-4 rounded-md border hover-elevate"
                      >
                        <div>
                          <h3 className="font-semibold" data-testid={`text-quiz-${quiz.id}`}>
                            {quiz.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {quiz.participants} participants
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          data-testid={`button-view-quiz-${quiz.id}`}
                        >
                          View Results
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
