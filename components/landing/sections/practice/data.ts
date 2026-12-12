import { Folder01Icon, Mic01Icon, Quiz01Icon, SourceCodeIcon } from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

export type Tone = "lilac" | "mint" | "peach" | "sky" | "butter" | "rose"
export type Kind = "lab" | "project" | "test" | "interview"

/**
 * The four ways to practise (docs/landing-page-layout.md, section 07). None of
 * them is built yet, so every version marks them "Coming soon".
 */
export const modes: {
  kind: Kind
  name: string
  body: string
  features: string[]
  icon: IconSvgElement
  tone: Tone
}[] = [
  {
    kind: "lab",
    name: "Practice lab",
    body: "Exercises, coding challenges and real-world tasks with hints and feedback.",
    features: ["Short exercises for each roadmap stage", "Coding challenges with hints", "Real-world tasks, like fixing a bug"],
    icon: SourceCodeIcon,
    tone: "lilac",
  },
  {
    kind: "project",
    name: "Projects",
    body: "Role-based briefs with clear rubrics. Submit a repo or live link for review.",
    features: ["Briefs written for your target role", "A rubric you see before you start", "Reviewed from your repo or live link"],
    icon: Folder01Icon,
    tone: "sky",
  },
  {
    kind: "test",
    name: "Tests and mock tests",
    body: "Skill, aptitude and coding tests with explanations and results by topic.",
    features: ["Skill and aptitude tests", "Timed coding tests", "Explanations and results by topic"],
    icon: Quiz01Icon,
    tone: "mint",
  },
  {
    kind: "interview",
    name: "Mock interviews",
    body: "Technical, behavioral and HR practice. AI feedback is coaching, not a hiring decision.",
    features: ["Technical, behavioral and HR rounds", "Feedback on what to improve", "Coaching, never a hiring decision"],
    icon: Mic01Icon,
    tone: "peach",
  },
]

/** Pastel tile colours: a light fill (`--tile`) and a darker ink for icons (`--tile-ink`). */
export function tone(name: Tone) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}
