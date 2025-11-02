import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Users, Laptop, Zap, Trophy, Clock } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <h1 className="text-2xl font-display font-bold text-primary">QuizLive</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 p-6">
        <div className="max-w-6xl mx-auto space-y-16 py-8">
          <div className="text-center space-y-6">
            <h2 className="font-display text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Real-time Interactive Quizzes
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create engaging quizzes and get instant feedback from participants in real-time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover-elevate border-2 transition-all">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20">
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

            <Card className="hover-elevate border-2 transition-all">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold text-lg">Instant Feedback</h4>
              <p className="text-sm text-muted-foreground">
                Get real-time results as participants answer questions
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold text-lg">Live Leaderboards</h4>
              <p className="text-sm text-muted-foreground">
                Track rankings and scores in real-time during the quiz
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold text-lg">Timed Questions</h4>
              <p className="text-sm text-muted-foreground">
                Add excitement with countdown timers for each question
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
