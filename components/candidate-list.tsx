"use client"

import type { Candidate } from "@/lib/types"
import CandidateItem from "./candidate-item"

interface CandidateListProps {
  candidates: Candidate[]
  onDelete: (id: string) => Promise<void>
}

export default function CandidateList({ candidates, onDelete }: CandidateListProps) {
  return (
    <div className="space-y-3">
      {candidates.map((candidate) => (
        <CandidateItem key={candidate.id} candidate={candidate} onDelete={onDelete} />
      ))}
    </div>
  )
}
