"use client"

import type React from "react"

import { useState } from "react"
import type { Candidate } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { validateCandidate } from "@/lib/validation"

interface CandidateFormProps {
  onSubmit: (candidate: Omit<Candidate, "id">) => Promise<void>
}

export default function CandidateForm({ onSubmit }: CandidateFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
    setSuccessMessage("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSuccessMessage("")

    // Validate form
    const validationErrors = validateCandidate(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(formData)
      setFormData({ name: "", email: "", role: "" })
      setErrors({})
      setSuccessMessage("Candidate added successfully!")
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (error) {
      setErrors({
        submit: error instanceof Error ? error.message : "Failed to add candidate",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1.5">
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          className={`w-full px-3 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${
            errors.name ? "border-destructive" : "border-input"
          }`}
          disabled={isSubmitting}
        />
        {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1.5">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john@example.com"
          className={`w-full px-3 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${
            errors.email ? "border-destructive" : "border-input"
          }`}
          disabled={isSubmitting}
        />
        {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Role Field */}
      <div>
        <label htmlFor="role" className="block text-sm font-medium mb-1.5">
          Role *
        </label>
        <select
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${
            errors.role ? "border-destructive" : "border-input"
          }`}
          disabled={isSubmitting}
        >
          <option value="">Select a role</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
          <option value="Product Manager">Product Manager</option>
          <option value="Designer">Designer</option>
          <option value="QA Engineer">QA Engineer</option>
        </select>
        {errors.role && <p className="text-destructive text-sm mt-1">{errors.role}</p>}
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-3 text-green-700 dark:text-green-200 text-sm">
          {successMessage}
        </div>
      )}

      {/* Submit Error */}
      {errors.submit && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-destructive text-sm">
          {errors.submit}
        </div>
      )}

      {/* Submit Button */}
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Adding..." : "Add Candidate"}
      </Button>
    </form>
  )
}
