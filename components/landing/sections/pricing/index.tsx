import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import s from "./pricing.module.css"

/** Open decision (docs/landing-page-layout.md): set the Premium price here. */
export const PREMIUM_PRICE = "[YOUR PRICE]"

type Item = { label: string; live?: boolean }

/** `live` marks what exists today (accounts, profile, Resume Studio). Everything else says "Soon". */
const free: Item[] = [
  { label: "Account, profile and resume builder", live: true },
  { label: "Career explorer and goals" },
  { label: "Basic skill gap analysis" },
  { label: "Learning roadmaps and resources" },
  { label: "Foundational tests" },
  { label: "XP, achievements and earned coins" },
]

const premium: Item[] = [
  { label: "Everything in Free" },
  { label: "Expanded test and mock-test library" },
  { label: "Advanced performance analytics" },
  { label: "More AI mentor and interview sessions" },
  { label: "Advanced resume tools and job matching" },
  { label: "Premium practice packs and season rewards" },
]

function Features({ items }: { items: Item[] }) {
  return (
    <ul className={s.features}>
      {items.map((item) => (
        <li key={item.label}>
          <span className={s.check}>
            <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.4} />
          </span>
          <span className={s.featureText}>{item.label}</span>
          {item.live && <span className={s.now}>Live now</span>}
        </li>
      ))}
    </ul>
  )
}

/** 11 · Free vs Premium: two plan cards, Premium highlighted. */
export function PricingSection({ id = "pricing" }: { id?: string }) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <p className={s.kicker}>
              <b>09</b>
              <span>Free vs Premium</span>
            </p>
            <h2 className={s.h2}>
              Start free. <em>Go further when you want to.</em>
            </h2>
          </div>
          <p className={s.lead}>
            You can make real progress without paying. Premium adds depth, not shortcuts.
          </p>
        </div>

        <div className={s.plans}>
          <article className={s.plan}>
            <div className={s.planHead}>
              <h3>Free</h3>
              <span className={s.planNote}>Core learning, always</span>
            </div>
            <p className={s.price}>
              <b>₹0</b>
              <span>forever</span>
            </p>
            <Features items={free} />
            <p className={s.footnote}>Features without “Live now” are on the way.</p>
            <Link href="/signup" className={s.btnSecondary}>
              Start for free
            </Link>
          </article>

          <article className={cn(s.plan, s.featured)}>
            <div className={s.planHead}>
              <h3>Premium</h3>
              <span className={s.soon}>
                <HugeiconsIcon icon={Clock01Icon} size={13} strokeWidth={2} />
                Coming soon
              </span>
            </div>
            <p className={s.price}>
              <b>{PREMIUM_PRICE}</b>
              <span>per month</span>
            </p>
            <Features items={premium} />
            <p className={s.footnote}>Never pay-to-win: Premium can&apos;t buy XP, rank or scores.</p>
            <Link href="/signup" className={s.btnLight}>
              Go Premium
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </Link>
          </article>
        </div>
      </div>
    </section>
  )
}
