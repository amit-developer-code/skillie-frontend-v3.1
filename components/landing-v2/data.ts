/**
 * Mock data for the redesigned landing page (app/landing). Everything here is
 * sample content for the mock-ups, not real users or results.
 */

export type Evidence = "assessed" | "project" | "self" | "missing"

export const evidenceLabel: Record<Evidence, string> = {
  assessed: "Assessed",
  project: "Shown in a project",
  self: "Self-declared",
  missing: "Missing evidence",
}

export type Role = {
  id: string
  name: string
  stage: number
  stageName: string
  skills: { name: string; evidence: Evidence }[]
  next: { title: string; time: string }
}

export const roles: Role[] = [
  {
    id: "frontend",
    name: "Frontend developer",
    stage: 2,
    stageName: "JavaScript core",
    skills: [
      { name: "HTML & CSS", evidence: "assessed" },
      { name: "JavaScript", evidence: "project" },
      { name: "React", evidence: "self" },
      { name: "Git & GitHub", evidence: "missing" },
    ],
    next: { title: "Practice set: array methods", time: "25 min" },
  },
  {
    id: "data",
    name: "Data analyst",
    stage: 3,
    stageName: "SQL & databases",
    skills: [
      { name: "Excel", evidence: "assessed" },
      { name: "SQL", evidence: "project" },
      { name: "Python (pandas)", evidence: "self" },
      { name: "Power BI", evidence: "missing" },
    ],
    next: { title: "SQL joins challenge", time: "30 min" },
  },
  {
    id: "design",
    name: "UI/UX designer",
    stage: 2,
    stageName: "Prototyping",
    skills: [
      { name: "Figma", evidence: "assessed" },
      { name: "Prototyping", evidence: "project" },
      { name: "User research", evidence: "self" },
      { name: "Accessibility", evidence: "missing" },
    ],
    next: { title: "Redesign a checkout flow", time: "2 hrs" },
  },
  {
    id: "ba",
    name: "Business analyst",
    stage: 1,
    stageName: "Data foundations",
    skills: [
      { name: "Excel", evidence: "assessed" },
      { name: "Stakeholder notes", evidence: "project" },
      { name: "Requirements writing", evidence: "self" },
      { name: "SQL", evidence: "missing" },
    ],
    next: { title: "Write five user stories", time: "40 min" },
  },
]

export const STAGES = 5

/** Sample Premium price for the mock-up. Replace with the real one. */
export const PREMIUM_PRICE = "₹149"
