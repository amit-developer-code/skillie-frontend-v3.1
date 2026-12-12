import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import s from "./faq.module.css"

/** Open decision (docs/landing-page-layout.md): the roles Skillie launches with. */
export const LAUNCH_ROLES = "[YOUR LAUNCH ROLES]"

const faqs = [
  {
    q: "Is Skillie free?",
    a: "Yes. Career discovery, roadmaps, foundational tests and the resume builder are free. Premium adds more tests, deeper analytics and more AI sessions. Today, accounts, your profile and Resume Studio are live; the rest is on the way.",
  },
  {
    q: "Does Skillie guarantee me a job?",
    a: "No, and no one honestly can. Skillie helps you prepare and prove your skills, which makes you a stronger candidate. You'll never see a “chance of being hired” score.",
  },
  {
    q: "Do you host the courses?",
    a: "Mostly we curate and link to trusted courses, docs and practice sites, each labelled free or paid, with its level and length.",
  },
  {
    q: "Which roles can I prepare for?",
    a: `${LAUNCH_ROLES}. We start with a focused set of roles and add more once their content is proven.`,
  },
  {
    q: "How is my readiness measured?",
    a: "From evidence: tests, projects, interview practice, your resume and your portfolio. Each skill shows whether it's Assessed, Shown in a project, Self-declared or Missing evidence, so you can see exactly what counts.",
  },
  {
    q: "Can I buy XP, coins or a better rank?",
    a: "No. Rewards come only from real progress, and Skillie Coins can't be cashed out. Premium adds depth, never shortcuts.",
  },
]

/** 13 · FAQ: heading on the left, an accordion on the right (first item open). */
export function FaqSection({ id = "faq" }: { id?: string }) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div>
          <p className={s.kicker}>
            <b>11</b>
            <span>FAQ</span>
          </p>
          <h2 className={s.h2}>
            Questions, <em>answered.</em>
          </h2>
          <p className={s.ask}>
            Something else on your mind? <Link href="/signup">Create a free account</Link> and look around first.
          </p>
        </div>

        <div className={s.list}>
          {faqs.map((faq, index) => (
            <details key={faq.q} className={s.item} open={index === 0}>
              <summary>
                {faq.q}
                <span className={s.toggle} aria-hidden="true">
                  <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={2} />
                </span>
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
