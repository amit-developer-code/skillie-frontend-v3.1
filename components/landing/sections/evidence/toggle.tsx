"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"

import { cn } from "@/lib/utils"

import { claims, levelOf, type Badge } from "./data"
import s from "./evidence.module.css"

const badgeClass: Record<Badge, string> = {
  good: s.badgeGood,
  info: s.badgeInfo,
  warn: s.badgeWarn,
  brand: s.badgeBrand,
}

/** V6 · Switch: the same four skills as a resume shows them, then as Skillie shows them. */
export function EvidenceToggle() {
  const [evidence, setEvidence] = useState(true)

  return (
    <div className={s.toggleCard}>
      <div className={s.toggleTop}>
        <div className={s.segmented} role="group" aria-label="View">
          <button type="button" aria-pressed={!evidence} onClick={() => setEvidence(false)}>
            What you claim
          </button>
          <button type="button" aria-pressed={evidence} onClick={() => setEvidence(true)}>
            What you&apos;ve shown
          </button>
        </div>
        <span className={s.sampleTag}>Sample</span>
      </div>

      <ul key={String(evidence)} className={cn(s.toggleList, s.swap)}>
        {claims.map((item) => {
          const level = levelOf(item.level)
          return (
            <li key={item.claim} className={s.toggleRow}>
              <span className={s.toggleClaim}>{item.claim}</span>
              {evidence ? (
                <span className={s.toggleProof}>
                  <span className={badgeClass[level.badge]}>
                    <HugeiconsIcon icon={level.icon} size={14} strokeWidth={2} />
                    {level.label}
                  </span>
                  {item.proof && <small>{item.proof}</small>}
                </span>
              ) : (
                <span className={s.toggleDot} aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ul>

      <p className={s.toggleNote} aria-live="polite">
        {evidence
          ? "On Skillie, each skill shows what backs it, and what doesn't yet."
          : "On a resume, every skill looks equally true."}
      </p>
    </div>
  )
}
