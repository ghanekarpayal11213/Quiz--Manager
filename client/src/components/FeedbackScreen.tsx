import { CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface FeedbackScreenProps {
  isCorrect: boolean;
  correctAnswer: string;
  userAnswer: string;
  score: number;
}

export function FeedbackScreen({
  isCorrect,
  correctAnswer,
  userAnswer,
  score,
}: FeedbackScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="max-w-2xl w-full">
        <CardContent className="p-12 text-center space-y-6">
          {isCorrect ? (
            <>
              <CheckCircle2 className="h-24 w-24 text-green-600 mx-auto" />
              <h2 className="font-display text-4xl font-bold text-green-600" data-testid="text-feedback-correct">
                Correct!
              </h2>
            </>
          ) : (
            <>
              <XCircle className="h-24 w-24 text-red-600 mx-auto" />
              <h2 className="font-display text-4xl font-bold text-red-600" data-testid="text-feedback-incorrect">
                Incorrect
              </h2>
            </>
          )}

          {!isCorrect && (
            <div className="space-y-2">
              <p className="text-muted-foreground">Your answer: {userAnswer}</p>
              <p className="text-foreground font-semibold">
                Correct answer: {correctAnswer}
              </p>
            </div>
          )}

          <div className="pt-4">
            <p className="text-sm text-muted-foreground mb-2">Your Score</p>
            <Badge variant="secondary" className="text-3xl px-6 py-2">
              <span data-testid="text-current-score">{score}</span>
            </Badge>
          </div>

          <p className="text-muted-foreground pt-4" data-testid="text-waiting-next">
            Waiting for next question...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
