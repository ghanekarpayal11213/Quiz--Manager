import { FeedbackScreen } from '../FeedbackScreen'

export default function FeedbackScreenExample() {
  return (
    <div className="space-y-8">
      <FeedbackScreen
        isCorrect={true}
        correctAnswer="Paris"
        userAnswer="Paris"
        score={850}
      />
    </div>
  )
}
