import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, GripVertical, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export function QuizBuilder() {
  const [quizTitle, setQuizTitle] = useState("");
  const [questions, setQuestions] = useState<QuizQuestion[]>([
    {
      id: "1",
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
    },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now().toString(),
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
      },
    ]);
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id: string, field: string, value: any) => {
    setQuestions(
      questions.map((q) =>
        q.id === id ? { ...q, [field]: value } : q
      )
    );
  };

  const updateOption = (questionId: string, optionIndex: number, value: string) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt, i) =>
                i === optionIndex ? value : opt
              ),
            }
          : q
      )
    );
  };

  const handleCreateQuiz = () => {
    console.log("Creating quiz:", { quizTitle, questions });
  };

  return (
    <div className="space-y-6">
      <div>
        <Label htmlFor="quiz-title">Quiz Title</Label>
        <Input
          id="quiz-title"
          placeholder="Enter quiz title"
          value={quizTitle}
          onChange={(e) => setQuizTitle(e.target.value)}
          className="mt-2"
          data-testid="input-quiz-title"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Questions</h3>
          <Button onClick={addQuestion} size="sm" data-testid="button-add-question">
            <Plus className="h-4 w-4 mr-2" />
            Add Question
          </Button>
        </div>

        {questions.map((question, qIndex) => (
          <Card key={question.id}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
              <div className="flex items-center gap-2">
                <GripVertical className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-base">Question {qIndex + 1}</CardTitle>
              </div>
              {questions.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeQuestion(question.id)}
                  data-testid={`button-remove-question-${qIndex}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor={`question-${question.id}`}>Question Text</Label>
                <Textarea
                  id={`question-${question.id}`}
                  placeholder="Enter your question"
                  value={question.question}
                  onChange={(e) =>
                    updateQuestion(question.id, "question", e.target.value)
                  }
                  className="mt-2"
                  data-testid={`input-question-${qIndex}`}
                />
              </div>

              <div className="space-y-3">
                <Label>Answer Options</Label>
                {question.options.map((option, oIndex) => (
                  <div key={oIndex} className="flex items-center gap-2">
                    <Badge variant="secondary" className="min-w-8 justify-center">
                      {String.fromCharCode(65 + oIndex)}
                    </Badge>
                    <Input
                      placeholder={`Option ${String.fromCharCode(65 + oIndex)}`}
                      value={option}
                      onChange={(e) =>
                        updateOption(question.id, oIndex, e.target.value)
                      }
                      data-testid={`input-option-${qIndex}-${oIndex}`}
                    />
                    <Button
                      variant={question.correctAnswer === oIndex ? "default" : "outline"}
                      size="icon"
                      onClick={() =>
                        updateQuestion(question.id, "correctAnswer", oIndex)
                      }
                      data-testid={`button-correct-${qIndex}-${oIndex}`}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-4">
        <Button onClick={handleCreateQuiz} className="w-full" data-testid="button-create-quiz">
          Create Quiz
        </Button>
        <Button variant="outline" className="w-full" data-testid="button-save-draft">
          Save Draft
        </Button>
      </div>
    </div>
  );
}
