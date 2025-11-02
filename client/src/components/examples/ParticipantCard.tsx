import { ParticipantCard } from '../ParticipantCard'

export default function ParticipantCardExample() {
  return (
    <div className="p-6 space-y-4 max-w-md">
      <ParticipantCard name="John Doe" status="correct" score={850} answer="A" />
      <ParticipantCard name="Jane Smith" status="incorrect" score={720} answer="C" />
      <ParticipantCard name="Mike Johnson" status="answered" score={600} />
      <ParticipantCard name="Sarah Williams" status="waiting" score={450} />
    </div>
  )
}
