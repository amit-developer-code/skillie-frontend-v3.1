import {
  BookOpen01Icon,
  Briefcase01Icon,
  ChartIncreaseIcon,
  CheckmarkBadge01Icon,
  Compass01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

export type Tone = "lilac" | "mint" | "peach" | "sky" | "butter" | "rose"

/**
 * The six career pillars (docs/landing-page-layout.md, section 03). `live` names
 * the part that exists today (Resume Studio, in Prepare); the rest is coming soon.
 */
export const pillars: {
  name: string
  summary: string
  features: string[]
  output: string
  live?: string
  icon: IconSvgElement
  tone: Tone
}[] = [
  {
    name: "Discover",
    summary: "Explore careers and choose a target role.",
    features: ["Career explorer by industry and function", "Role requirements and progression maps", "Compare roles side by side"],
    output: "A clear career goal",
    icon: Compass01Icon,
    tone: "lilac",
  },
  {
    name: "Learn",
    summary: "See your skill gap and the best places to close it.",
    features: ["Skill gap analysis for your target role", "A curated resource library", "Free or paid, level, length and language"],
    output: "A prioritized learning list",
    icon: BookOpen01Icon,
    tone: "sky",
  },
  {
    name: "Practice",
    summary: "Turn knowledge into things you can actually do.",
    features: ["Guided exercises and coding challenges", "Projects with rubrics and reviews", "GitHub and live-project links as proof"],
    output: "Evidence you can apply a skill",
    icon: SourceCodeIcon,
    tone: "mint",
  },
  {
    name: "Evaluate",
    summary: "Measure what you know and what still needs work.",
    features: ["Skill tests and timed mock tests", "Coding and role-based assessments", "Explanations and topic-level results"],
    output: "A reliable view of your level",
    icon: CheckmarkBadge01Icon,
    tone: "butter",
  },
  {
    name: "Prepare",
    summary: "Present your work and get ready for interviews.",
    features: ["Resume Studio with versions per role", "Portfolio and Skill Passport", "AI mock interviews with feedback"],
    output: "An evidence-backed profile",
    live: "Resume Studio",
    icon: Briefcase01Icon,
    tone: "peach",
  },
  {
    name: "Grow",
    summary: "Keep momentum after the first job, too.",
    features: ["Weekly plan and learning calendar", "Skill progress over time", "Next-role recommendations"],
    output: "A career that keeps moving",
    icon: ChartIncreaseIcon,
    tone: "rose",
  },
]

export const num = (index: number) => String(index + 1).padStart(2, "0")

/** Pastel colours for a tile: `--tile` (fill) and `--tile-ink` (icon and text). */
export function tone(name: Tone) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}
