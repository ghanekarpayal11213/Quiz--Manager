import { FeedbackScreen } from "@/components/FeedbackScreen";

export default function QuizFeedbackPage() {
  return (
    <FeedbackScreen
      isCorrect={true}
      correctAnswer="Hyper Text Markup Language"
      userAnswer="Hyper Text Markup Language"
      score={100}
    />
  );
}
