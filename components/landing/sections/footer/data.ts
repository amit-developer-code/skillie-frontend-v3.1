import { Building03Icon, LayoutGridIcon, UserGroupIcon } from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"

/**
 * Footer columns (docs/landing-page-layout.md, Footer). An item without
 * `href` has no page yet: it's shown as text with a "Soon" tag, never as a
 * dead link. Resume Studio is the only live product, so it goes to sign-up.
 */
export type FooterLink = { label: string; href?: string }

export const columns: { title: string; icon: IconSvgElement; links: FooterLink[] }[] = [
  {
    title: "Product",
    icon: LayoutGridIcon,
    links: [
      { label: "Career explorer", href: "/#pillars" },
      { label: "Roadmaps", href: "/#roadmap" },
      { label: "Resource library" },
      { label: "Practice and tests" },
      { label: "Resume Studio", href: "/signup" },
    ],
  },
  {
    title: "Community",
    icon: UserGroupIcon,
    links: [{ label: "Clans" }, { label: "Skill Battles" }, { label: "Leaderboards" }, { label: "Events" }],
  },
  {
    title: "Company",
    icon: Building03Icon,
    links: [{ label: "About" }, { label: "Contact" }, { label: "Privacy" }, { label: "Terms" }],
  },
]

export const BLURB = "Career preparation that turns learning into proof."
export const TAGLINE = "Your skills. Your story. Your next step."
export const COPYRIGHT = "© 2026 Skillie."
