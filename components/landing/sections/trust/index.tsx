import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkBadge01Icon, Idea01Icon, Shield01Icon, ViewIcon } from "@hugeicons/core-free-icons"

import { type Tone, tone } from "../../tone"
import s from "./trust.module.css"

/** The four trust points (docs/landing-page-layout.md, section 12). */
const points: { title: string; body: string; icon: typeof ViewIcon; tone: Tone }[] = [
  { title: "You control your profile", body: "Choose what's public. Export or delete your data whenever you like.", icon: ViewIcon, tone: "sky" },
  { title: "No invented experience", body: "Resume help works from what you've told us and what you've done. It improves your words, never your history.", icon: CheckmarkBadge01Icon, tone: "mint" },
  { title: "No pay-to-win", body: "Purchases never change scores, ranks or who you compete against.", icon: Shield01Icon, tone: "lilac" },
  { title: "Clear recommendations", body: "Every suggested skill or step tells you why it's there. No chance-of-being-hired scores.", icon: Idea01Icon, tone: "butter" },
]

/** 12 · Trust and fairness: the heading and a pledge on the left, four numbered points on the right. */
export function TrustSection({ id = "trust" }: { id?: string }) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.intro}>
          <p className={s.kicker}>
            <b>10</b>
            <span>Trust and fairness</span>
          </p>
          <h2 className={s.h2}>
            Built to be fair <em>and honest with you.</em>
          </h2>
          <blockquote className={s.pledge}>
            “We&apos;ll never promise you a job. We&apos;ll show you what you can prove, and what&apos;s still missing.”
          </blockquote>
        </div>

        <ol className={s.list}>
          {points.map((point, index) => (
            <li key={point.title} className={s.point} style={tone(point.tone)}>
              <span className={s.icon}>
                <HugeiconsIcon icon={point.icon} size={20} strokeWidth={1.8} />
              </span>
              <div>
                <span className={s.num}>0{index + 1}</span>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
