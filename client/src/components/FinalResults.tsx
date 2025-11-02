import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FinalResultsProps {
  playerName: string;
  score: number;
  rank: number;
  totalParticipants: number;
  correctAnswers: number;
  totalQuestions: number;
}

export function FinalResults({
  playerName,
  score,
  rank,
  totalParticipants,
  correctAnswers,
  totalQuestions,
}: FinalResultsProps) {
  const getRankIcon = () => {
    if (rank === 1) return <Trophy className="h-16 w-16 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-16 w-16 text-gray-400" />;
    if (rank === 3) return <Award className="h-16 w-16 text-amber-700" />;
    return <Award className="h-16 w-16 text-primary" />;
  };

  const getRankMessage = () => {
    if (rank === 1) return "Champion! 🎉";
    if (rank === 2) return "Runner-up! 🥈";
    if (rank === 3) return "Third Place! 🥉";
    return "Great Job!";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center pb-4">
          <CardTitle className="font-display text-3xl">Quiz Complete!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="text-center space-y-4">
            {getRankIcon()}
            <div>
              <h2 className="font-display text-4xl font-bold mb-2" data-testid="text-rank-message">
                {getRankMessage()}
              </h2>
              <p className="text-lg text-muted-foreground" data-testid="text-player-name">
                {playerName}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">Your Score</p>
                <p className="text-4xl font-bold text-primary" data-testid="text-final-score">
                  {score}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">Your Rank</p>
                <p className="text-4xl font-bold" data-testid="text-final-rank">
                  #{rank}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Correct Answers</span>
                <Badge variant="secondary" className="text-lg" data-testid="text-correct-total">
                  {correctAnswers} / {totalQuestions}
                </Badge>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Accuracy</span>
                <Badge variant="secondary" className="text-lg" data-testid="text-accuracy">
                  {Math.round((correctAnswers / totalQuestions) * 100)}%
                </Badge>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Total Participants</span>
                <Badge variant="secondary" className="text-lg" data-testid="text-total-participants-final">
                  {totalParticipants}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full" size="lg" onClick={() => console.log("Exit quiz")} data-testid="button-exit-quiz">
            Exit Quiz
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
