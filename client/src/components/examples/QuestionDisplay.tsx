import { QuestionDisplay } from '../QuestionDisplay'

export default function QuestionDisplayExample() {
  return (
    <QuestionDisplay
      questionNumber={3}
      totalQuestions={10}
      question="What is the capital of France?"
      options={[
        "London",
        "Paris",
        "Berlin",
        "Madrid"
      ]}
      timeLimit={30}
    />
  )
}
