import {
  BookOpen01Icon,
  BubbleChatIcon,
  CheckmarkBadge01Icon,
  File01Icon,
  Route01Icon,
  Target02Icon,
} from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

export type Tone = "lilac" | "mint" | "peach" | "sky" | "butter" | "rose"

/**
 * The six answers (docs/landing-page-layout.md, section 02). `title` and `body`
 * are the doc's copy; `question`, `detail` and `gets` feed the larger versions.
 * `live` is the part that exists today (Resume Studio); the rest is coming soon.
 */
export const answers: {
  title: string
  body: string
  question: string
  detail: string
  gets: string[]
  live?: string
  icon: IconSvgElement
  tone: Tone
}[] = [
  {
    title: "What to learn",
    body: "The skills your target role needs.",
    question: "What should I learn?",
    detail: "Pick a target role. Skillie lists the skills it asks for and marks the ones you already have.",
    gets: ["The skills the role needs", "What you already have", "Your gap, most important first"],
    icon: Target02Icon,
    tone: "lilac",
  },
  {
    title: "Where to learn it",
    body: "Curated courses, docs and practice.",
    question: "Where do I learn it?",
    detail: "Every skill links to hand-picked resources you can filter by price, level, length and language.",
    gets: ["Courses, docs and videos", "Free and paid options", "Picked for your level"],
    icon: BookOpen01Icon,
    tone: "sky",
  },
  {
    title: "How to learn it",
    body: "An ordered roadmap that adapts.",
    question: "In what order?",
    detail: "Your roadmap puts those resources in order and adjusts as you move faster or slower.",
    gets: ["Stages in the right order", "A weekly plan that fits your time", "A clear next step, every day"],
    icon: Route01Icon,
    tone: "mint",
  },
  {
    title: "How to prove it",
    body: "Projects, practice and tests.",
    question: "How do I prove I can do it?",
    detail: "Practice, projects and skill tests turn what you learned into evidence that counts.",
    gets: ["Exercises and challenges", "Projects for your portfolio", "Skill tests and mock tests"],
    icon: CheckmarkBadge01Icon,
    tone: "butter",
  },
  {
    title: "How to present it",
    body: "Resume, portfolio and Skill Passport.",
    question: "How do I show employers?",
    detail: "What you prove flows into your resume, your portfolio and a Skill Passport you can share.",
    gets: ["A resume for each role you apply to", "Portfolio pages for your projects", "A shareable Skill Passport"],
    live: "Resume Studio",
    icon: File01Icon,
    tone: "peach",
  },
  {
    title: "How to prepare",
    body: "Mock interviews and applications.",
    question: "Am I ready for the interview?",
    detail: "Practise interviews for your role and get each application ready before you send it.",
    gets: ["Mock interviews with feedback", "Questions for your target role", "Applications, ready to send"],
    icon: BubbleChatIcon,
    tone: "rose",
  },
]

export const num = (index: number) => String(index + 1).padStart(2, "0")

/** Pastel colours for a tile: `--tile` (fill) and `--tile-ink` (icon and text). */
export function tone(name: Tone) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}
