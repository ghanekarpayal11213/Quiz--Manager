import { QuestionDisplay } from "@/components/QuestionDisplay";
import { useAntiCheat } from "@/hooks/useAntiCheat";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function QuizQuestionPage() {
  const { toast } = useToast();
  
  const { violations, isTabActive } = useAntiCheat({
    enabled: true,
    onTabSwitch: () => {
      toast({
        variant: "destructive",
        title: "Warning: Tab Switch Detected",
        description: "Please stay on this page during the quiz. Violations are being recorded.",
      });
    },
    onCopyAttempt: () => {
      toast({
        variant: "destructive",
        title: "Warning: Copy Attempt Blocked",
        description: "Copying text is not allowed during the quiz.",
      });
    },
  });

  return (
    <div>
      {!isTabActive && (
        <Alert variant="destructive" className="fixed top-4 left-1/2 -translate-x-1/2 max-w-md z-50">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Please Return to Quiz</AlertTitle>
          <AlertDescription>
            You have switched away from the quiz. Violations: {violations}
          </AlertDescription>
        </Alert>
      )}
      
      <QuestionDisplay
        questionNumber={1}
        totalQuestions={10}
        question="What does HTML stand for?"
        options={[
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Home Tool Markup Language",
          "Hyperlinks and Text Markup Language"
        ]}
        timeLimit={30}
      />
    </div>
  );
}
