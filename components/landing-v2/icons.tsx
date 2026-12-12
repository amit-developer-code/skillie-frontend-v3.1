import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, CheckmarkBadge01Icon, Folder01Icon, UserIcon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { type Evidence, evidenceLabel } from "./data"
import s from "./v2.module.css"

const evidenceIcon = {
  assessed: CheckmarkBadge01Icon,
  project: Folder01Icon,
  self: UserIcon,
  missing: Alert02Icon,
}

/** An evidence badge: always an icon and a word, never colour alone. */
export function EvidenceBadge({ evidence, className }: { evidence: Evidence; className?: string }) {
  return (
    <span className={cn(s.badge, s[`badge_${evidence}`], className)}>
      <HugeiconsIcon icon={evidenceIcon[evidence]} size={13} strokeWidth={2.2} />
      {evidenceLabel[evidence]}
    </span>
  )
}
