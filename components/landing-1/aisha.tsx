import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

import x from "./l1.module.css"

/*
 * One sample student whose story runs down the home page, so every section shows the same
 * person at the same point instead of unrelated mock data. Keep her facts consistent:
 *
 * Aisha Khan, final-year BCA student in Pune, aiming for Frontend developer.
 * 8 hrs a week, Wednesdays off for exams. Started with HTML and CSS (her college fest
 * site); JavaScript was weak; React, Git and testing were missing.
 * Now, week 14: JavaScript Assessed (82% test), React Shown in a project (budget tracker
 * app), Git only self-declared, testing next; about 6 weeks from job-ready.
 */

/** "Aisha's story" card: the same element in every section, saying where she is now. */
export function AishaNote({ step, children, className }: { step: string; children: ReactNode; className?: string }) {
  return (
    <aside className={cn(x.aisha, className)} aria-label={`Aisha's story, ${step}`}>
      <span className={x.aishaAvatar} aria-hidden="true">
        AK
      </span>
      <div>
        <small>Aisha&apos;s story · {step}</small>
        <p>{children}</p>
      </div>
    </aside>
  )
}

/** One-line version for inside cards: a small avatar and what Aisha did with this. */
export function AishaLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn(x.aishaLine, className)}>
      <span className={x.aishaDot} aria-hidden="true">
        AK
      </span>
      <span>
        <b>Aisha:</b> {children}
      </span>
    </p>
  )
}
