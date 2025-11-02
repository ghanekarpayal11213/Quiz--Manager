import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";
import lobbyBg from "@assets/generated_images/Quiz_lobby_background_pattern_bbeb4836.png";

export function QuizLobby() {
  const [quizCode, setQuizCode] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const handleJoin = () => {
    if (quizCode && playerName) {
      console.log("Joining quiz:", { quizCode, playerName });
      setIsJoined(true);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        backgroundImage: `url(${lobbyBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
      
      <Card className="w-full max-w-md relative z-10">
        <CardHeader className="text-center">
          <CardTitle className="font-display text-3xl mb-2">
            {isJoined ? "Waiting to Start" : "Join Quiz"}
          </CardTitle>
          <p className="text-muted-foreground">
            {isJoined
              ? "Get ready! The quiz will begin soon."
              : "Enter the quiz code to participate"}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {!isJoined ? (
            <>
              <div>
                <Label htmlFor="quiz-code">Quiz Code</Label>
                <Input
                  id="quiz-code"
                  placeholder="Enter 6-digit code"
                  value={quizCode}
                  onChange={(e) => setQuizCode(e.target.value.toUpperCase())}
                  className="mt-2 text-center text-2xl tracking-widest font-bold"
                  maxLength={6}
                  data-testid="input-quiz-code"
                />
              </div>

              <div>
                <Label htmlFor="player-name">Your Name</Label>
                <Input
                  id="player-name"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="mt-2"
                  data-testid="input-player-name"
                />
              </div>

              <Button
                onClick={handleJoin}
                disabled={!quizCode || !playerName}
                className="w-full"
                size="lg"
                data-testid="button-join-quiz"
              >
                Join Quiz
              </Button>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="inline-flex items-center gap-2 text-primary mb-4">
                <Users className="h-6 w-6 animate-pulse" />
                <span className="text-lg font-semibold" data-testid="text-waiting-status">
                  5 participants waiting
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                The host will start the quiz shortly
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
