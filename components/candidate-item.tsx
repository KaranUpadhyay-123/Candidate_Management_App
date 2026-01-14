"use client"

import { useState } from "react"
import type { Candidate } from "@/lib/types"
import { Button } from "@/components/ui/button"

interface CandidateItemProps {
  candidate: Candidate
  onDelete: (id: string) => Promise<void>
}

export default function CandidateItem({ candidate, onDelete }: CandidateItemProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this candidate?")) {
      return
    }

    setIsDeleting(true)
    try {
      await onDelete(candidate.id)
    } catch (error) {
      console.error("Failed to delete candidate:", error)
      alert("Failed to delete candidate")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex items-start justify-between p-4 border border-input rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground truncate">{candidate.name}</h3>
        <p className="text-sm text-muted-foreground truncate">{candidate.email}</p>
        <p className="text-sm text-primary mt-1">{candidate.role}</p>
      </div>
      <Button
        variant="destructive"
        size="sm"
        onClick={handleDelete}
        disabled={isDeleting}
        className="ml-4 flex-shrink-0"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </Button>
    </div>
  )
}
