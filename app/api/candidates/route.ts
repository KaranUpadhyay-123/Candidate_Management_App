import { type NextRequest, NextResponse } from "next/server"
import type { Candidate } from "@/lib/types"
import { validateCandidate } from "@/lib/validation"

// In-memory storage for candidates
let candidates: Candidate[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Frontend Developer",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    role: "Backend Developer",
  },
  {
    id: "3",
    name: "Carol White",
    email: "carol@example.com",
    role: "Full Stack Developer",
  },
]

// GET: Retrieve all candidates
export async function GET() {
  return NextResponse.json(candidates)
}

// POST: Add a new candidate
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the candidate data
    const validationErrors = validateCandidate(body)
    if (Object.keys(validationErrors).length > 0) {
      return NextResponse.json(validationErrors, { status: 400 })
    }

    // Create new candidate with unique ID
    const newCandidate: Candidate = {
      id: Date.now().toString(),
      name: body.name.trim(),
      email: body.email.trim(),
      role: body.role.trim(),
    }

    candidates.push(newCandidate)
    return NextResponse.json(newCandidate, { status: 201 })
  } catch (error) {
    console.error("Error adding candidate:", error)
    return NextResponse.json({ error: "Failed to add candidate" }, { status: 500 })
  }
}

// DELETE: Remove a candidate by ID
export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Candidate ID is required" }, { status: 400 })
    }

    const initialLength = candidates.length
    candidates = candidates.filter((c) => c.id !== id)

    if (candidates.length === initialLength) {
      return NextResponse.json({ error: "Candidate not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Candidate deleted successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error deleting candidate:", error)
    return NextResponse.json({ error: "Failed to delete candidate" }, { status: 500 })
  }
}
