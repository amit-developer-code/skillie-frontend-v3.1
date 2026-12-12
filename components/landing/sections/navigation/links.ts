import {
  BookOpen01Icon,
  Briefcase01Icon,
  ChartIncreaseIcon,
  CheckmarkBadge01Icon,
  Compass01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"

/** Landing-page links. Absolute (`/#…`) so they also work from other pages. */
export const navLinks = [
  { label: "How it works", href: "/#how" },
  { label: "Product", href: "/#pillars" },
  { label: "Roadmaps", href: "/#roadmap" },
  { label: "Who it's for", href: "/#who" },
  { label: "Pricing", href: "/#pricing" },
]

/** The six career pillars, for menus that list the product. */
export const productLinks: {
  label: string
  body: string
  href: string
  icon: IconSvgElement
  tone: "lilac" | "sky" | "mint" | "butter" | "peach" | "rose"
}[] = [
  { label: "Discover", body: "Explore careers and pick a target role", href: "/#pillars", icon: Compass01Icon, tone: "lilac" },
  { label: "Learn", body: "Your skill gap and where to close it", href: "/#roadmap", icon: BookOpen01Icon, tone: "sky" },
  { label: "Practice", body: "Exercises, challenges and projects", href: "/#pillars", icon: SourceCodeIcon, tone: "mint" },
  { label: "Evaluate", body: "Skill tests and mock tests", href: "/#pillars", icon: CheckmarkBadge01Icon, tone: "butter" },
  { label: "Prepare", body: "Resume, portfolio and interviews", href: "/#pillars", icon: Briefcase01Icon, tone: "peach" },
  { label: "Grow", body: "Weekly plans and next-role steps", href: "/#pillars", icon: ChartIncreaseIcon, tone: "rose" },
]

/** One line per landing-page link, for the larger menus. */
export const linkDetails: Record<string, string> = {
  "How it works": "Five steps from the job you want to proof that you're ready.",
  Product: "Discover, learn, practice, evaluate, prepare and grow, in one place.",
  Roadmaps: "What to learn, in what order, with resources for every step.",
  "Who it's for": "Students, career switchers, self-taught and returning learners.",
  Pricing: "Free to start. Premium adds depth, not shortcuts.",
}
