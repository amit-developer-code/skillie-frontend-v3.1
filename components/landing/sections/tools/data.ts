import { Briefcase01Icon, File01Icon, Link01Icon, Shield01Icon } from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

export type Tone = "lilac" | "mint" | "peach" | "sky" | "butter" | "rose"
export type Kind = "resume" | "portfolio" | "passport" | "tracker"

/**
 * The four career tools (docs/landing-page-layout.md, section 08). Only
 * Resume Studio is built; the other three are marked "Coming soon" everywhere.
 * Resume Studio's features are the ones the builder actually has today.
 */
export const tools: {
  kind: Kind
  name: string
  live: boolean
  body: string
  features: string[]
  icon: IconSvgElement
  tone: Tone
}[] = [
  {
    kind: "resume",
    name: "Resume Studio",
    live: true,
    body: "Clean templates, a live preview and a PDF ready to send. Start from your profile, a blank page or a file you already have.",
    features: ["Two templates, sized for A4", "A live preview as you type", "Copy a resume to tailor it for each role", "Download a PDF"],
    icon: File01Icon,
    tone: "lilac",
  },
  {
    kind: "portfolio",
    name: "Portfolio",
    live: false,
    body: "Show your projects with links, write-ups and reviews.",
    features: ["Projects with repo and live links", "A short write-up for each", "Reviews from Skillie projects"],
    icon: Link01Icon,
    tone: "sky",
  },
  {
    kind: "passport",
    name: "Skill Passport",
    live: false,
    body: "A shareable profile with every skill labelled by its evidence.",
    features: ["Every skill shows its evidence", "Self-declared kept apart from tested", "You choose who can see it"],
    icon: Shield01Icon,
    tone: "mint",
  },
  {
    kind: "tracker",
    name: "Application tracker",
    live: false,
    body: "Saved jobs, applications, interview dates and follow-ups.",
    features: ["Saved jobs and applications", "Interview dates in one place", "Reminders to follow up"],
    icon: Briefcase01Icon,
    tone: "peach",
  },
]

/** Where "Try the resume builder" goes: the real builder, after sign-up. */
export const BUILDER_HREF = "/signup"

/** Pastel tile colours: a light fill (`--tile`) and a darker ink for icons (`--tile-ink`). */
export function tone(name: Tone) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}
