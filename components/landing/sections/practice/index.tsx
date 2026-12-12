import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  Award01Icon,
  CheckmarkBadge01Icon,
  Clock01Icon,
  Idea01Icon,
  RepeatIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { modes, tone } from "./data"
import { Screen, Thumb } from "./mocks"
import s from "./practice.module.css"
import { PracticeWorkspaceTabs } from "./workspace"

/** Every version takes an optional anchor as `id` (this section has none in the layout doc). */
type Props = { id?: string }

function Kicker() {
  return (
    <p className={s.kicker}>
      <b>05</b>
      <span>Practice and assessments</span>
    </p>
  )
}

function Heading() {
  return (
    <h2 className={s.h2}>
      Practice that feels like <em>the real job.</em>
    </h2>
  )
}

function Lead({ className }: { className?: string }) {
  return (
    <p className={cn(s.lead, className)}>
      Exercises, projects, tests and interviews, each tied to the skills your roadmap needs.
    </p>
  )
}

/** None of the four is built yet: every version says so. */
function Soon({ children = "Coming soon", className }: { children?: string; className?: string }) {
  return (
    <span className={cn(s.soonPill, className)}>
      <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
      {children}
    </span>
  )
}

function Head() {
  return (
    <div className={s.head}>
      <div>
        <Kicker />
        <Heading />
      </div>
      <div className={s.headSide}>
        <Lead />
        <Soon>Practice, projects and tests are coming soon</Soon>
      </div>
    </div>
  )
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className={s.features}>
      {items.map((feature) => (
        <li key={feature}>
          <span>
            <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} />
          </span>
          {feature}
        </li>
      ))}
    </ul>
  )
}

/* V1 · Cards: the original. Four cards with dark artwork on top */

export function PracticeCards({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.cards}>
          {modes.map((mode) => (
            <article key={mode.kind} className={s.card}>
              <Thumb kind={mode.kind} />
              <div className={s.cardBody}>
                <h3>{mode.name}</h3>
                <p>{mode.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* V2 · Workspace: interactive. Four tabs, each opening a sample of that kind of practice */

export function PracticeWorkspace({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <PracticeWorkspaceTabs />
      </div>
    </section>
  )
}

/* V3 · Rows: one wide row per kind of practice, text and a sample screen, alternating sides */

export function PracticeRows({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.rows}>
          {modes.map((mode, index) => (
            <li key={mode.kind} className={s.row} style={tone(mode.tone)}>
              <div className={s.rowText}>
                <span className={s.rowNum}>0{index + 1}</span>
                <span className={s.rowIcon}>
                  <HugeiconsIcon icon={mode.icon} size={22} strokeWidth={1.8} />
                </span>
                <h3>{mode.name}</h3>
                <p>{mode.body}</p>
                <Features items={mode.features} />
                <Soon />
              </div>
              <div className={s.rowArt}>
                <Screen kind={mode.kind} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V4 · Bento: four tiles of mixed sizes, each with a sample screen */

export function PracticeBento({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ul className={s.bento}>
          {modes.map((mode) => (
            <li key={mode.kind} className={cn(s.tile, s[`tile_${mode.kind}`])} style={tone(mode.tone)}>
              <div className={s.tileTop}>
                <span className={s.rowIcon}>
                  <HugeiconsIcon icon={mode.icon} size={22} strokeWidth={1.8} />
                </span>
                <Soon />
              </div>
              <h3>{mode.name}</h3>
              <p>{mode.body}</p>
              <Screen kind={mode.kind} className={s.tileScreen} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* V5 · Loop: one sample exercise going round try → feedback → retry, then into a test and evidence */

const loop = [
  { step: "Try", title: "Practice set: array methods", note: "1 of 3 checks pass", icon: RepeatIcon, tone: "lilac" },
  { step: "Feedback", title: "Hint: give reduce() a starting value", note: "Right when you need it", icon: Idea01Icon, tone: "butter" },
  { step: "Retry", title: "3 of 3 checks pass", note: "As many tries as you need", icon: Tick02Icon, tone: "mint" },
  { step: "Test", title: "JavaScript skill test", note: "Passed, with results by topic", icon: CheckmarkBadge01Icon, tone: "sky" },
  { step: "Evidence", title: "JavaScript · Assessed", note: "Added to your skills", icon: Award01Icon, tone: "mint" },
] as const

export function PracticeLoop({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.loopCard}>
          <div className={s.loopTop}>
            <p className={s.loopTitle}>How one exercise turns into evidence</p>
            <span className={s.sampleTag}>Sample</span>
          </div>
          <div className={s.loopBracket} aria-hidden="true">
            <span>
              <HugeiconsIcon icon={RepeatIcon} size={14} strokeWidth={2} />
              Repeat until it clicks
            </span>
          </div>
          <ol className={s.loop}>
            {loop.map((item, index) => (
              <li key={item.step} className={s.loopStep} style={tone(item.tone)}>
                <span className={s.loopIcon}>
                  <HugeiconsIcon icon={item.icon} size={18} strokeWidth={2} />
                </span>
                <span className={s.loopLabel}>
                  {index + 1} · {item.step}
                </span>
                <b>{item.title}</b>
                <small>{item.note}</small>
                {index < loop.length - 1 && (
                  <span className={s.loopArrow} aria-hidden="true">
                    <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className={s.loopModes}>
          <p>The same loop runs in all four:</p>
          <ul>
            {modes.map((mode) => (
              <li key={mode.kind} style={tone(mode.tone)}>
                <HugeiconsIcon icon={mode.icon} size={16} strokeWidth={1.8} />
                {mode.name}
              </li>
            ))}
          </ul>
          <p className={s.loopNote}>Mock-interview feedback is coaching, not a hiring decision.</p>
        </div>
      </div>
    </section>
  )
}

export const practiceVersions = [
  {
    id: "cards",
    name: "Cards",
    description:
      "The original. Four cards with dark artwork on top (code, a rubric, a test question, an interview) and a “Coming soon” badge.",
    Component: PracticeCards,
  },
  {
    id: "workspace",
    name: "Workspace",
    description:
      "Interactive. Four tabs; each opens its features and a sample screen: a code exercise, a project brief, a test question, a mock interview.",
    Component: PracticeWorkspace,
  },
  {
    id: "rows",
    name: "Rows",
    description:
      "One wide pastel row per kind of practice, text and features beside a sample screen, alternating sides.",
    Component: PracticeRows,
  },
  {
    id: "bento",
    name: "Bento",
    description:
      "Four pastel tiles in two rows of mixed widths, each with a sample screen. The practice lab and mock interviews get the wide tiles.",
    Component: PracticeBento,
  },
  {
    id: "loop",
    name: "Loop",
    description:
      "One sample exercise going round try → feedback → retry, then into a skill test and evidence. The four kinds of practice sit below.",
    Component: PracticeLoop,
  },
] as const

export type PracticeVersion = (typeof practiceVersions)[number]["id"]

/** The landing-page practice and assessments section. Pick a version from `practiceVersions`. */
export function PracticeSection({ version = "cards" }: { version?: PracticeVersion }) {
  const { Component } = practiceVersions.find((item) => item.id === version) ?? practiceVersions[0]
  return <Component id="practice" />
}
