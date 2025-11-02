import { QuestionDisplay } from "@/components/QuestionDisplay";

export default function QuizQuestionPage() {
  return (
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
  );
}
