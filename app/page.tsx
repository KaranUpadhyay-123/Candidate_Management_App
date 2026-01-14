"use client"

import { useState, useEffect } from "react"
import CandidateForm from "@/components/candidate-form"
import CandidateList from "@/components/candidate-list"
import type { Candidate } from "@/lib/types"
import { Card } from "@/components/ui/card"

export default function Home() {
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch candidates on mount
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/candidates")
        if (!response.ok) throw new Error("Failed to fetch candidates")
        const data = await response.json()
        setCandidates(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchCandidates()
  }, [])

  // Add new candidate
  const handleAddCandidate = async (newCandidate: Omit<Candidate, "id">) => {
    try {
      const response = await fetch("/api/candidates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCandidate),
      })
      if (!response.ok) throw new Error("Failed to add candidate")
      const data = await response.json()
      setCandidates([...candidates, data])
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add candidate")
    }
  }

  // Delete candidate
  const handleDeleteCandidate = async (id: string) => {
    try {
      const response = await fetch(`/api/candidates?id=${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to delete candidate")
      setCandidates(candidates.filter((c) => c.id !== id))
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete candidate")
    }
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Candidate Manager</h1>
          <p className="text-muted-foreground">
            Manage your candidates efficiently with a clean and intuitive interface.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive">{error}</div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Section */}
          <div>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Add New Candidate</h2>
              <CandidateForm onSubmit={handleAddCandidate} />
            </Card>
          </div>

          {/* Candidates List Section */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Candidates ({candidates.length})</h2>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : candidates.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No candidates yet. Add one to get started!</p>
              ) : (
                <CandidateList candidates={candidates} onDelete={handleDeleteCandidate} />
              )}
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
