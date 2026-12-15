import type { ReactNode } from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { LogoWordmark } from "@/components/logo-wordmark"
import { loud } from "@/components/landing-v2/fonts"
import { EvidenceBadge } from "@/components/landing-v2/icons"
import type { Evidence } from "@/components/landing-v2/data"
import s from "@/components/landing-v2/v2.module.css"
import x from "@/components/landing-1/l1.module.css"

import a from "./bold-auth.module.css"

const passport: { name: string; evidence: Evidence; proof: string }[] = [
  { name: "JavaScript", evidence: "assessed", proof: "Passed the JavaScript skill test · 82%" },
  { name: "React", evidence: "project", proof: "Budget tracker app · GitHub + live link" },
  { name: "Testing", evidence: "missing", proof: "Next on her roadmap" },
]

/**
 * The auth layout in the home page's bold style (components/landing-1 on top of
 * components/landing-v2): the form in an outlined card on the left, and an indigo panel
 * with the tagline and Aisha's Skill Passport on the right. Used by /login and /signup; the form's
 * own fields and buttons are restyled by `.form` in bold-auth.module.css.
 */
export function BoldAuthPage({ children }: { children: ReactNode }) {
  return (
    <div className={cn(s.page, x.indigo, loud.variable, a.page)}>
      <div className={a.side}>
        <Link href="/" className={a.logo} aria-label="Skillie home">
          <LogoWordmark />
        </Link>

        <main className={a.main}>
          <div className={cn(a.card, a.form)}>{children}</div>
        </main>

        <p className={a.copy}>© 2026 Skillie</p>
      </div>

      <aside className={a.panel} aria-label="About Skillie">
        <p className={a.kicker}>Learn. Practice. Prove.</p>
        <h2 className={a.title}>
          Your skills.
          <br />
          Your story.
          <br />
          <mark>Your next step.</mark>
        </h2>

        <div className={a.passport} aria-label="Sample Skill Passport">
          <div className={a.passportHead}>
            <span className={a.avatar} aria-hidden="true">
              AK
            </span>
            <div>
              <b>Aisha&apos;s Skill Passport</b>
              <small>Frontend developer · Pune</small>
            </div>
            <span className={s.sample}>Sample</span>
          </div>
          <ul>
            {passport.map((row) => (
              <li key={row.name}>
                <div>
                  <b>{row.name}</b>
                  <small>{row.proof}</small>
                </div>
                <EvidenceBadge evidence={row.evidence} />
              </li>
            ))}
          </ul>
        </div>

        <p className={a.live}>
          <span className={a.liveDot} aria-hidden="true" />
          Live today: your profile and Resume Studio. Roadmaps, tests and the Skill Passport are on the way.
        </p>
      </aside>
    </div>
  )
}
