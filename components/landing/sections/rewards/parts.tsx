import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon, Shield01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import s from "./rewards.module.css"

/** Shared pieces of every rewards version. The section sits on a dark band. */

export function Head() {
  return (
    <div className={s.head}>
      <div>
        <p className={s.kicker}>
          <b>07</b>
          <span>Learn. Practice. Compete. Improve. Repeat.</span>
        </p>
        <h2 className={s.h2}>
          Come back to build your skills, <em>the way you&apos;d come back to a good game.</em>
        </h2>
      </div>
      <div className={s.headSide}>
        <p className={s.lead}>
          Rewards come from real progress. You can&apos;t buy XP, a higher rank or a better score.
        </p>
        <Soon>The game layer is coming soon</Soon>
      </div>
    </div>
  )
}

export function Soon({ children = "Coming soon", className }: { children?: string; className?: string }) {
  return (
    <span className={cn(s.soon, className)}>
      <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
      {children}
    </span>
  )
}

export function Sample({ className }: { className?: string }) {
  return <span className={cn(s.sample, className)}>Sample</span>
}

export function FairLine({ className }: { className?: string }) {
  return (
    <p className={cn(s.fair, className)}>
      <HugeiconsIcon icon={Shield01Icon} size={20} strokeWidth={1.8} />
      No pay-to-win. You can&apos;t buy XP, a higher rank or a better score.
    </p>
  )
}
