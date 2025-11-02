import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Users, Laptop } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <h1 className="text-2xl font-display font-bold text-primary">QuizLive</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center space-y-4">
            <h2 className="font-display text-5xl font-bold">
              Real-time Interactive Quizzes
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create engaging quizzes and get instant feedback from participants in real-time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10">
                  <Users className="h-12 w-12 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-semibold">Join Quiz</h3>
                <p className="text-muted-foreground">
                  Enter a quiz code to participate in a live quiz session
                </p>
                <Link href="/quiz/join">
                  <Button size="lg" className="w-full" data-testid="button-join-quiz-home">
                    Join as Participant
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10">
                  <Laptop className="h-12 w-12 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-semibold">Admin Dashboard</h3>
                <p className="text-muted-foreground">
                  Create quizzes and monitor participant responses in real-time
                </p>
                <Link href="/admin">
                  <Button size="lg" variant="outline" className="w-full" data-testid="button-admin-home">
                    Go to Admin Panel
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
