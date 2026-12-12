import { ChampionIcon, Coins01Icon, FireIcon, UserGroupIcon } from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"

export type Kind = "xp" | "coins" | "quests" | "clans"

/**
 * The four parts of the game layer (docs/landing-page-layout.md, section 09;
 * blueprint §7–8). None of it is built yet, so every version says "Coming soon".
 * `earn` is what counts; `guard` is what the blueprint rules out.
 */
export const rewards: {
  kind: Kind
  name: string
  body: string
  earn: string[]
  guard: string
  icon: IconSvgElement
}[] = [
  {
    kind: "xp",
    name: "XP and levels",
    body: "Rise from Explorer to Master as you finish lessons, projects and roadmaps.",
    earn: ["Finish a lesson or roadmap task", "Pass a skill test", "Complete a project"],
    guard: "XP can't be bought, and you never lose it for a slow week.",
    icon: ChampionIcon,
  },
  {
    kind: "coins",
    name: "Skillie Coins",
    body: "Earn coins for real work and spend them on extra tests, practice packs and themes.",
    earn: ["Pass tests and finish projects", "Complete weekly quests", "Spend on extras, never on scores"],
    guard: "Core learning stays free. Coins never buy XP, rank or a better score.",
    icon: Coins01Icon,
  },
  {
    kind: "quests",
    name: "Quests and streaks",
    body: "Small daily and weekly goals tied to your roadmap, with room for rest days.",
    earn: ["Goals picked from your roadmap", "Streaks count learning days, not app opens", "Rest days built in"],
    guard: "No guilt messages when you take a break.",
    icon: FireIcon,
  },
  {
    kind: "clans",
    name: "Clans and Skill Battles",
    body: "Learn with a group, compete on fair terms and join seasonal events.",
    earn: ["Weekly goals shared with your clan", "Battles on one topic, scored for accuracy", "Seasonal events"],
    guard: "Leaderboards are opt-in, and a bigger clan doesn't win just by size.",
    icon: UserGroupIcon,
  },
]

/** Rank names from the blueprint (§7.4). Illustrative; final thresholds aren't set. */
export const ranks = ["Explorer", "Learner", "Builder", "Achiever", "Specialist", "Master"] as const
