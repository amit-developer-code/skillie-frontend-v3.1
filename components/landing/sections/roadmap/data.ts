import {
  Award01Icon,
  BookOpen01Icon,
  Briefcase01Icon,
  PlayIcon,
  Quiz01Icon,
  RefreshIcon,
  Route01Icon,
  SourceCodeIcon,
  Target02Icon,
} from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

export type Tone = "lilac" | "mint" | "peach" | "sky" | "butter" | "rose"

/** The five roadmap benefits (docs/landing-page-layout.md, section 05). */
export const benefits: { title: string; body: string; icon: IconSvgElement; tone: Tone }[] = [
  {
    title: "In the right order",
    body: "Prerequisites come first, so nothing feels out of reach.",
    icon: Route01Icon,
    tone: "lilac",
  },
  {
    title: "Fits your week",
    body: "Effort estimates and a weekly plan you control.",
    icon: Target02Icon,
    tone: "sky",
  },
  {
    title: "Your choice of resources",
    body: "Free and paid options, labelled by level and length.",
    icon: BookOpen01Icon,
    tone: "mint",
  },
  {
    title: "Replans with you",
    body: "Fell behind or raced ahead? The plan adjusts.",
    icon: RefreshIcon,
    tone: "peach",
  },
  {
    title: "Ends in proof",
    body: "Every stage closes with a test, an exercise or a project.",
    icon: Award01Icon,
    tone: "butter",
  },
]

/* Sample roadmap: Frontend developer. Everything below is shown tagged "Sample". */

export type StageState = "done" | "active" | "next"

export const stages: { name: string; state: StageState; icon: IconSvgElement; tone: Tone }[] = [
  { name: "HTML & CSS", state: "done", icon: SourceCodeIcon, tone: "mint" },
  { name: "JavaScript core", state: "active", icon: SourceCodeIcon, tone: "lilac" },
  { name: "React", state: "next", icon: Route01Icon, tone: "sky" },
  { name: "Portfolio project", state: "next", icon: Briefcase01Icon, tone: "peach" },
]

export const resources: {
  name: string
  meta: string
  price: "Free" | "Paid"
  icon: IconSvgElement
}[] = [
  { name: "Language guide", meta: "Documentation · Beginner · ~3 h", price: "Free", icon: BookOpen01Icon },
  { name: "Modern JavaScript course", meta: "Video course · Intermediate · ~6 h", price: "Paid", icon: PlayIcon },
  { name: "Array and object drills", meta: "Practice set · ~45 min", price: "Free", icon: SourceCodeIcon },
]

export const proofs: { label: string; icon: IconSvgElement }[] = [
  { label: "Skill test", icon: Quiz01Icon },
  { label: "Coding challenge", icon: SourceCodeIcon },
  { label: "Mini project", icon: Briefcase01Icon },
]

/** Pastel tile colours: a light fill (`--tile`) and a darker ink for icons (`--tile-ink`). */
export function tone(name: Tone) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}
