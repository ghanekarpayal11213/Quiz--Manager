import { LiveSessionControl } from '../LiveSessionControl'

export default function LiveSessionControlExample() {
  return (
    <div className="p-6 max-w-2xl">
      <LiveSessionControl quizTitle="JavaScript Fundamentals" totalQuestions={10} />
    </div>
  )
}
