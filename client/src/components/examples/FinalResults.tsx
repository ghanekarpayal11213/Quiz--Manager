import { FinalResults } from '../FinalResults'

export default function FinalResultsExample() {
  return (
    <FinalResults
      playerName="Alex Johnson"
      score={1250}
      rank={1}
      totalParticipants={25}
      correctAnswers={8}
      totalQuestions={10}
    />
  )
}
