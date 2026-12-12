import {
  Alert02Icon,
  BubbleChatIcon,
  CheckmarkBadge01Icon,
  File02Icon,
  Github01Icon,
  Globe02Icon,
  Mic01Icon,
  Quiz01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

/* Evidence and readiness (docs/landing-page-layout.md, section 06). Everything
   about a learner below is a sample and is shown tagged "Sample". */

export type Badge = "good" | "info" | "warn" | "brand"

/** The four evidence badges a skill can carry, strongest first. */
export const levels: {
  key: "assessed" | "project" | "self" | "missing"
  label: string
  what: string
  badge: Badge
  icon: IconSvgElement
  examples: string[]
}[] = [
  {
    key: "assessed",
    label: "Assessed",
    what: "You passed a skill test or an assessment for it.",
    badge: "good",
    icon: CheckmarkBadge01Icon,
    examples: ["React", "HTML & CSS"],
  },
  {
    key: "project",
    label: "Shown in a project",
    what: "You used it in a project you linked, with code or a live page.",
    badge: "good",
    icon: Github01Icon,
    examples: ["JavaScript", "Responsive design"],
  },
  {
    key: "self",
    label: "Self-declared",
    what: "You say you know it. A fair start, but not proof yet.",
    badge: "info",
    icon: BubbleChatIcon,
    examples: ["SQL", "Figma"],
  },
  {
    key: "missing",
    label: "Missing evidence",
    what: "The role needs it and nothing shows it yet.",
    badge: "warn",
    icon: Alert02Icon,
    examples: ["Git", "Testing"],
  },
]

/** The sample "My skills" list: one skill per badge. */
export const mySkills: { name: string; level: (typeof levels)[number]["key"] }[] = [
  { name: "React", level: "assessed" },
  { name: "JavaScript", level: "project" },
  { name: "SQL", level: "self" },
  { name: "Git", level: "missing" },
]

export function levelOf(key: (typeof levels)[number]["key"]) {
  return levels.find((level) => level.key === key)!
}

export type Strength = "strong" | "some" | "missing"

export const strengths: Record<Strength, { label: string; short: string; badge: Badge; filled: number }> = {
  strong: { label: "Strong evidence", short: "Strong", badge: "good", filled: 3 },
  some: { label: "Some evidence", short: "Some", badge: "brand", filled: 2 },
  missing: { label: "Missing evidence", short: "Missing", badge: "warn", filled: 0 },
}

/** The six readiness dimensions, as a sample frontend-developer profile. */
export const dimensions: {
  name: string
  strength: Strength
  counts: string
  next?: string
  icon: IconSvgElement
}[] = [
  {
    name: "Technical skills",
    strength: "strong",
    counts: "Skill tests and the skills they cover",
    icon: SourceCodeIcon,
  },
  {
    name: "Practical projects",
    strength: "some",
    counts: "Reviewed projects with code or a live link",
    next: "Add a second reviewed project",
    icon: Github01Icon,
  },
  {
    name: "Assessments",
    strength: "strong",
    counts: "Coding and role-based assessments",
    icon: Quiz01Icon,
  },
  {
    name: "Interview practice",
    strength: "missing",
    counts: "Mock interviews and their feedback",
    next: "Try a mock interview",
    icon: Mic01Icon,
  },
  {
    name: "Resume",
    strength: "some",
    counts: "A resume that links to your evidence",
    next: "Link two projects to your resume",
    icon: File02Icon,
  },
  {
    name: "Portfolio",
    strength: "missing",
    counts: "A public portfolio or Skill Passport",
    next: "Publish your portfolio",
    icon: Globe02Icon,
  },
]

/** "4 of 6": areas with at least some evidence. */
export const withEvidence = dimensions.filter((item) => item.strength !== "missing").length

/** Resume claims and the evidence behind them (Claims version). */
export const claims: { claim: string; level: (typeof levels)[number]["key"]; proof?: string }[] = [
  { claim: "Proficient in React", level: "assessed", proof: "React skill test, passed" },
  { claim: "Builds responsive sites in JavaScript", level: "project", proof: "Portfolio site · code and live link" },
  { claim: "Comfortable with SQL", level: "self" },
  { claim: "Uses Git daily", level: "missing" },
]

/** Pastel tile colours, as in the other sections. */
export function tone(name: "lilac" | "mint" | "peach" | "sky" | "butter" | "rose") {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}

/** How a skill's evidence builds up over time (Trail version). */
export const trails: {
  skill: string
  steps: { level: (typeof levels)[number]["key"]; detail: string }[]
  next?: string
}[] = [
  {
    skill: "React",
    steps: [
      { level: "self", detail: "Added to your skills" },
      { level: "project", detail: "Portfolio site, reviewed" },
      { level: "assessed", detail: "React skill test, passed" },
    ],
  },
  {
    skill: "JavaScript",
    steps: [
      { level: "self", detail: "Added to your skills" },
      { level: "project", detail: "To-do app, code and live link" },
    ],
    next: "Take the JavaScript skill test",
  },
  {
    skill: "Git",
    steps: [{ level: "missing", detail: "Your target role asks for it" }],
    next: "Link a repository with your commit history",
  },
]

/** Kinds of evidence, the columns of the Matrix version. */
export const sources = ["Skill test", "Project", "Mock interview", "On your resume"] as const

/** Which kinds of evidence back each skill (Matrix version). */
export const matrix: { skill: string; has: boolean[]; level: (typeof levels)[number]["key"] }[] = [
  { skill: "React", has: [true, true, false, true], level: "assessed" },
  { skill: "JavaScript", has: [false, true, false, true], level: "project" },
  { skill: "Responsive design", has: [false, true, false, false], level: "project" },
  { skill: "SQL", has: [false, false, false, true], level: "self" },
  { skill: "Git", has: [false, false, false, false], level: "missing" },
]
