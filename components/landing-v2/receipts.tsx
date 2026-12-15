"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { StarIcon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import type { Evidence } from "./data"
import { EvidenceBadge } from "./icons"
import s from "./v2.module.css"

export type Claim = { name: string; note: string; stars: number }
export type ReceiptRow = { name: string; evidence: Evidence; proof: string }

const defaultClaims: Claim[] = [
  { name: "JavaScript", note: "Expert", stars: 5 },
  { name: "React", note: "Advanced", stars: 4 },
  { name: "Python", note: "Intermediate", stars: 4 },
  { name: "Team player", note: "Very good", stars: 5 },
]

const defaultReceipts: ReceiptRow[] = [
  { name: "JavaScript", evidence: "assessed", proof: "Passed the JavaScript skill test · 82%" },
  { name: "React", evidence: "project", proof: "Budget tracker app · GitHub + live link" },
  { name: "Python", evidence: "self", proof: "You said so. Take the test to back it up." },
  { name: "SQL", evidence: "missing", proof: "Your target role needs it. It's next on your roadmap." },
]

/**
 * Toggle between a typical resume skills list and the same person's evidence on Skillie.
 * Pass `title`, `claims` and `receipts` to show a named person's passport (as the home page does).
 */
export function Receipts({
  title = "Skill Passport",
  claims = defaultClaims,
  receipts = defaultReceipts,
}: {
  title?: string
  claims?: Claim[]
  receipts?: ReceiptRow[]
} = {}) {
  const [view, setView] = useState<"claims" | "receipts">("receipts")

  return (
    <div className={s.receipts}>
      <div className={s.switch} role="tablist" aria-label="Compare">
        <button
          type="button"
          role="tab"
          aria-selected={view === "claims"}
          className={cn(view === "claims" && s.switchOn)}
          onClick={() => setView("claims")}
        >
          Typical resume
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "receipts"}
          className={cn(view === "receipts" && s.switchOn)}
          onClick={() => setView("receipts")}
        >
          On Skillie
        </button>
      </div>

      {view === "claims" ? (
        <div className={cn(s.receiptCard, s.claimCard)} role="tabpanel" key="claims">
          <p className={s.receiptTitle}>Skills</p>
          <ul>
            {claims.map((claim) => (
              <li key={claim.name}>
                <b>{claim.name}</b>
                <span className={s.stars} aria-label={`${claim.stars} of 5 stars, ${claim.note}`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <HugeiconsIcon
                      key={index}
                      icon={StarIcon}
                      size={14}
                      strokeWidth={2}
                      className={index < claim.stars ? s.starOn : undefined}
                    />
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <p className={s.claimNote}>Says who? A recruiter can&apos;t check any of this.</p>
        </div>
      ) : (
        <div className={s.receiptCard} role="tabpanel" key="receipts">
          <div className={s.receiptHead}>
            <p className={s.receiptTitle}>{title}</p>
            <span className={s.sample}>Sample</span>
          </div>
          <ul>
            {receipts.map((item) => (
              <li key={item.name} className={s.receiptRow}>
                <div>
                  <b>{item.name}</b>
                  <small>{item.proof}</small>
                </div>
                <EvidenceBadge evidence={item.evidence} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
