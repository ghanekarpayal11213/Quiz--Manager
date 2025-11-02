import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";

interface QuestionDisplayProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: string[];
  timeLimit?: number;
}

export function QuestionDisplay({
  questionNumber,
  totalQuestions,
  question,
  options,
  timeLimit = 30,
}: QuestionDisplayProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);

  const handleSelectOption = (index: number) => {
    console.log("Selected option:", index);
    setSelectedOption(index);
  };

  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div className="min-h-screen flex flex-col p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between gap-4 mb-2 flex-wrap">
          <Badge variant="secondary" data-testid="text-question-number">
            Question {questionNumber} of {totalQuestions}
          </Badge>
          <span className="text-sm font-medium" data-testid="text-time-remaining">
            {timeRemaining}s
          </span>
        </div>
        <Progress value={(timeRemaining / timeLimit) * 100} />
      </div>

      <div className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full">
        <h2 className="font-display text-4xl font-bold text-center mb-12" data-testid="text-question">
          {question}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((option, index) => (
            <Card
              key={index}
              className={`p-6 cursor-pointer transition-all hover-elevate active-elevate-2 ${
                selectedOption === index
                  ? "border-4 border-primary scale-105"
                  : "border-2"
              }`}
              onClick={() => handleSelectOption(index)}
              data-testid={`button-option-${index}`}
            >
              <div className="flex items-center gap-4">
                <Badge
                  variant={selectedOption === index ? "default" : "secondary"}
                  className="text-lg min-w-10 h-10 flex items-center justify-center"
                >
                  {optionLabels[index]}
                </Badge>
                <p className="text-xl font-medium flex-1">{option}</p>
                {selectedOption === index && (
                  <Check className="h-6 w-6 text-primary" />
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
