import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  ChartIncreaseIcon,
  Idea01Icon,
  Mortarboard01Icon,
  RefreshIcon,
  UserSwitchIcon,
} from "@hugeicons/core-free-icons"

import { type Tone, tone } from "../../tone"
import s from "./who.module.css"

/** The five learner types (docs/landing-page-layout.md, section 10). */
const personas: { title: string; start: string; focus: string; icon: IconSvgElement; tone: Tone }[] = [
  {
    title: "Students and fresh graduates",
    start: "A degree, some coursework, no clear first role.",
    focus: "A realistic first role and the projects to back it up.",
    icon: Mortarboard01Icon,
    tone: "lilac",
  },
  {
    title: "Career switchers",
    start: "Years of experience, in a different field.",
    focus: "What transfers, and only what's new for the role.",
    icon: UserSwitchIcon,
    tone: "peach",
  },
  {
    title: "Early-career professionals",
    start: "A first job and an eye on the next one.",
    focus: "Specializing, gathering proof, aiming one role up.",
    icon: ChartIncreaseIcon,
    tone: "mint",
  },
  {
    title: "Self-taught learners",
    start: "Plenty of tutorials, nothing that proves it.",
    focus: "Structure for what you know, turned into evidence.",
    icon: Idea01Icon,
    tone: "butter",
  },
  {
    title: "Returning learners",
    start: "Time away, and unsure what's changed.",
    focus: "Checking what you remember, refreshing only what's needed.",
    icon: RefreshIcon,
    tone: "sky",
  },
]

/** 10 · Who it's for: five pastel cards, each from a starting point to what Skillie focuses on. */
export function WhoSection({ id = "who" }: { id?: string }) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <p className={s.kicker}>
              <b>08</b>
              <span>Who it&apos;s for</span>
            </p>
            <h2 className={s.h2}>
              Wherever you&apos;re <em>starting from.</em>
            </h2>
          </div>
          <p className={s.lead}>
            Skillie starts from what you already know, so nobody begins at zero and nobody skips the basics
            they need.
          </p>
        </div>

        <ul className={s.grid}>
          {personas.map((persona) => (
            <li key={persona.title} className={s.card} style={tone(persona.tone)}>
              <span className={s.icon}>
                <HugeiconsIcon icon={persona.icon} size={22} strokeWidth={1.8} />
              </span>
              <h3>{persona.title}</h3>
              <dl>
                <div>
                  <dt>You start with</dt>
                  <dd>{persona.start}</dd>
                </div>
                <span className={s.arrow} aria-hidden="true">
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
                </span>
                <div>
                  <dt>Skillie focuses on</dt>
                  <dd>{persona.focus}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
