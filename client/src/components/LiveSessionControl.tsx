import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, SkipForward, Square, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface LiveSessionControlProps {
  quizTitle?: string;
  totalQuestions?: number;
}

export function LiveSessionControl({
  quizTitle = "Sample Quiz",
  totalQuestions = 10,
}: LiveSessionControlProps) {
  const [sessionStatus, setSessionStatus] = useState<"waiting" | "active" | "ended">("waiting");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [participantCount, setParticipantCount] = useState(0);

  const startQuiz = () => {
    console.log("Starting quiz");
    setSessionStatus("active");
    setCurrentQuestion(1);
  };

  const nextQuestion = () => {
    if (currentQuestion < totalQuestions) {
      console.log("Next question");
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const endQuiz = () => {
    console.log("Ending quiz");
    setSessionStatus("ended");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <CardTitle className="font-display text-2xl">{quizTitle}</CardTitle>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium" data-testid="text-participant-count">
                {participantCount} participants
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {sessionStatus === "waiting" && (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                Waiting to start quiz...
              </p>
              <Button onClick={startQuiz} size="lg" className="w-full" data-testid="button-start-quiz">
                <Play className="h-5 w-5 mr-2" />
                Start Quiz
              </Button>
            </div>
          )}

          {sessionStatus === "active" && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-sm font-medium">Progress</span>
                  <Badge variant="secondary" data-testid="text-question-progress">
                    Question {currentQuestion} of {totalQuestions}
                  </Badge>
                </div>
                <Progress value={(currentQuestion / totalQuestions) * 100} />
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={nextQuestion}
                  disabled={currentQuestion >= totalQuestions}
                  className="flex-1"
                  data-testid="button-next-question"
                >
                  <SkipForward className="h-5 w-5 mr-2" />
                  Next Question
                </Button>
                <Button
                  onClick={endQuiz}
                  variant="destructive"
                  className="flex-1"
                  data-testid="button-end-quiz"
                >
                  <Square className="h-5 w-5 mr-2" />
                  End Quiz
                </Button>
              </div>
            </div>
          )}

          {sessionStatus === "ended" && (
            <div className="text-center py-8">
              <p className="text-lg font-semibold mb-2">Quiz Ended</p>
              <p className="text-muted-foreground">
                View the results dashboard for detailed analytics
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
