import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import s from "./tools.module.css"

/** "Available now" (Resume Studio only) or "Coming soon". Always an icon and a word, never colour alone. */
export function Status({ live, className }: { live: boolean; className?: string }) {
  return live ? (
    <span className={cn(s.livePill, className)}>
      <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} />
      Available now
    </span>
  ) : (
    <span className={cn(s.soonPill, className)}>
      <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
      Coming soon
    </span>
  )
}
