import { FinalResults } from "@/components/FinalResults";

export default function QuizResultsPage() {
  return (
    <FinalResults
      playerName="You"
      score={850}
      rank={3}
      totalParticipants={25}
      correctAnswers={8}
      totalQuestions={10}
    />
  );
}
