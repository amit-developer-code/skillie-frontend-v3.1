import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import s from "./how.module.css"

/** "Live now: …" for the part that exists today, "Coming soon" for the rest. */
export function Status({ live, className }: { live?: string; className?: string }) {
  return live ? (
    <span className={cn(s.status, className)}>
      <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} />
      Live now: {live}
    </span>
  ) : (
    <span className={cn(s.status, s.statusSoon, className)}>
      <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
      Coming soon
    </span>
  )
}
