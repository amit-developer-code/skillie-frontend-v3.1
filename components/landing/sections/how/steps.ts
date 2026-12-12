import {
  Briefcase01Icon,
  CheckmarkBadge01Icon,
  Quiz01Icon,
  Route01Icon,
  Target02Icon,
} from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

export type Tone = "lilac" | "mint" | "peach" | "sky" | "butter" | "rose"

/**
 * The five steps of the user journey (docs/landing-page-layout.md, section 04).
 * `leaves` is what the user has at the end of the step; `live` names the part
 * that exists today (Resume Studio, in the last step).
 */
export const steps: {
  title: string
  short: string
  body: string
  detail: string
  chips: string[]
  leaves: string
  /** Where the user starts this step (From → To version). */
  before: string
  /** What the user might ask at this step (Chat version). */
  you: string
  live?: string
  icon: IconSvgElement
  tone: Tone
}[] = [
  {
    title: "Choose a target role",
    short: "Choose a role",
    body: "Browse careers or search for a role. Save more than one if you're still deciding.",
    detail:
      "Each role shows what the job involves, the skills it asks for and where it can lead, so you pick with your eyes open.",
    chips: ["Target role", "Role profile"],
    leaves: "A clear target role",
    before: "Not sure which job to aim for",
    you: "I think I want to be a frontend developer. Where do I begin?",
    icon: Target02Icon,
    tone: "lilac",
  },
  {
    title: "See your skill gap",
    short: "See the gap",
    body: "Add what you already know and take an optional diagnostic to see what's missing.",
    detail:
      "Skillie compares your skills with the role and sorts the rest into what you have, what you're learning and what's missing.",
    chips: ["Skill gap", "Diagnostic"],
    leaves: "A list of the skills you're missing",
    before: "No idea what you're missing",
    you: "I already know some HTML and CSS. What else does the job need?",
    icon: Quiz01Icon,
    tone: "peach",
  },
  {
    title: "Follow your roadmap",
    short: "Follow the plan",
    body: "Learn in the right order, at a pace that fits your week.",
    detail:
      "Prerequisites come first. Each stage links to curated resources, labelled free or paid, and the plan adjusts when life gets in the way.",
    chips: ["Roadmap", "Weekly plan"],
    leaves: "A plan for this week",
    before: "A pile of bookmarked courses",
    you: "Where do I start, and how much can I fit into a week?",
    icon: Route01Icon,
    tone: "sky",
  },
  {
    title: "Prove it",
    short: "Prove it",
    body: "Practice, build projects and pass tests that count as evidence.",
    detail:
      "Exercises, reviewed projects and assessments turn “I studied it” into “I can show it”. Every result is saved as evidence.",
    chips: ["Projects", "Test results"],
    leaves: "Evidence for each skill",
    before: "“I watched a course on it”",
    you: "How do I show I can actually do this?",
    icon: CheckmarkBadge01Icon,
    tone: "mint",
  },
  {
    title: "Present and prepare",
    short: "Get ready",
    body: "Build your resume from real work and practice interviews.",
    detail:
      "Your evidence flows into a resume, a portfolio and a Skill Passport. Mock interviews help you talk about it with confidence.",
    chips: ["Resume", "Mock interview"],
    leaves: "A resume backed by real work",
    before: "A resume that lists skills but can't prove them",
    you: "I think I'm ready. How do I show employers?",
    live: "Resume Studio",
    icon: Briefcase01Icon,
    tone: "butter",
  },
]

/** "01", "02", … */
export function num(index: number) {
  return String(index + 1).padStart(2, "0")
}

/** Pastel tile colours: a light fill (`--tile`) and a darker ink for icons (`--tile-ink`). */
export function tone(name: Tone) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}
