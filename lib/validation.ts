import type { Candidate } from "./types"

type ValidationErrors = Partial<Record<keyof Omit<Candidate, "id">, string>>

export function validateCandidate(data: Omit<Candidate, "id">): ValidationErrors {
  const errors: ValidationErrors = {}

  // Validate name
  if (!data.name || data.name.trim().length === 0) {
    errors.name = "Name is required"
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters"
  } else if (data.name.trim().length > 100) {
    errors.name = "Name must not exceed 100 characters"
  }

  // Validate email
  if (!data.email || data.email.trim().length === 0) {
    errors.email = "Email is required"
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      errors.email = "Please enter a valid email address"
    }
  }

  // Validate role
  if (!data.role || data.role.trim().length === 0) {
    errors.role = "Role is required"
  }

  return errors
}
