import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ParticipantCard } from "./ParticipantCard";
import { Trophy, Users, Target } from "lucide-react";

export function ResultsDashboard() {
  const mockParticipants = [
    { name: "Alice Chen", status: "correct" as const, score: 950, answer: "B" },
    { name: "Bob Martinez", status: "incorrect" as const, score: 820, answer: "A" },
    { name: "Carol Davis", status: "answered" as const, score: 750, answer: "C" },
    { name: "David Lee", status: "waiting" as const, score: 680 },
    { name: "Emma Wilson", status: "correct" as const, score: 620, answer: "B" },
  ];

  const stats = {
    totalParticipants: 5,
    averageScore: 764,
    correctAnswers: 2,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-md bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Participants</p>
                <p className="text-3xl font-bold" data-testid="text-total-participants">
                  {stats.totalParticipants}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-md bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Average Score</p>
                <p className="text-3xl font-bold" data-testid="text-average-score">
                  {stats.averageScore}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-md bg-primary/10">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Correct Answers</p>
                <p className="text-3xl font-bold" data-testid="text-correct-answers">
                  {stats.correctAnswers}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Live Participants</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockParticipants.map((participant) => (
            <ParticipantCard key={participant.name} {...participant} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
