import type { CSSProperties } from "react"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  Clock01Icon,
  RefreshIcon,
  SquareLock02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { benefits, proofs, resources, stages, tone } from "./data"
import s from "./roadmap.module.css"

/** Every version takes the landing-page anchor (`/#roadmap`) as `id`. */
type Props = { id?: string }

function Kicker() {
  return (
    <p className={s.kicker}>
      <b>03</b>
      <span>Learning roadmaps</span>
    </p>
  )
}

function Heading() {
  return (
    <h2 className={s.h2}>
      A roadmap, <em>not a checklist.</em>
    </h2>
  )
}

function Lead({ className }: { className?: string }) {
  return (
    <p className={cn(s.lead, className)}>
      Skillie doesn&apos;t hand you a list of topics. It puts them in order, fits them to your
      week, points you to good resources and ends every stage with proof.
    </p>
  )
}

/** Roadmaps aren't built yet: every version says so. */
function Soon({ className }: { className?: string }) {
  return (
    <span className={cn(s.soon, className)}>
      <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
      Roadmaps are coming soon
    </span>
  )
}

function Head({ className }: { className?: string }) {
  return (
    <div className={cn(s.head, className)}>
      <div>
        <Kicker />
        <Heading />
      </div>
      <div className={s.headSide}>
        <Lead />
        <Soon />
      </div>
    </div>
  )
}

function Icon({ icon, size = 18 }: { icon: IconSvgElement; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} />
}

/** Numbered marker that ties a part of the sample card to a benefit (Annotated version). */
function Mark({ n, show }: { n: number; show?: boolean }) {
  if (!show) return null
  return (
    <span className={s.mark} aria-hidden="true">
      {n}
    </span>
  )
}

/** The sample "Stage 2 · JavaScript core" card. `numbered` adds markers 1–5 for the Annotated version. */
function StageCard({ numbered, className }: { numbered?: boolean; className?: string }) {
  return (
    <div className={cn(s.stage, className)}>
      <div className={s.stageHead}>
        <div>
          <p className={s.eyebrow}>Stage 2 of 4</p>
          <p className={s.stageTitle}>JavaScript core</p>
        </div>
        <span className={s.sampleTag}>Sample</span>
      </div>

      <p className={s.stageLine}>
        <Mark n={1} show={numbered} />
        <HugeiconsIcon icon={Tick02Icon} size={15} strokeWidth={2.2} />
        Unlocked after HTML &amp; CSS
      </p>
      <p className={s.stageLine}>
        <Mark n={2} show={numbered} />
        <HugeiconsIcon icon={Clock01Icon} size={15} strokeWidth={2} />
        About 4 h a week, on the days you pick
      </p>

      <p className={s.partLabel}>
        <Mark n={3} show={numbered} />
        Where to learn it
      </p>
      <ul className={s.resources}>
        {resources.map((item) => (
          <li key={item.name} className={s.resource}>
            <span className={s.resourceIcon}>
              <Icon icon={item.icon} size={16} />
            </span>
            <span className={s.resourceText}>
              <b>{item.name}</b>
              <small>{item.meta}</small>
            </span>
            <span className={item.price === "Free" ? s.priceFree : s.pricePaid}>{item.price}</span>
          </li>
        ))}
      </ul>

      <p className={s.replan}>
        <Mark n={4} show={numbered} />
        <HugeiconsIcon icon={RefreshIcon} size={15} strokeWidth={2} />
        Missed Wednesday? Its practice set moved to Saturday.
      </p>

      <p className={s.partLabel}>
        <Mark n={5} show={numbered} />
        How you&apos;ll prove it
      </p>
      <div className={s.proofs}>
        {proofs.map((proof) => (
          <span key={proof.label}>
            <Icon icon={proof.icon} size={14} />
            {proof.label}
          </span>
        ))}
      </div>
    </div>
  )
}

function BenefitList({ className }: { className?: string }) {
  return (
    <ul className={cn(s.benefits, className)}>
      {benefits.map((benefit) => (
        <li key={benefit.title} style={tone(benefit.tone)}>
          <span className={s.benefitIcon}>
            <Icon icon={benefit.icon} />
          </span>
          <div>
            <b>{benefit.title}</b>
            <p>{benefit.body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/* V1 · Planner: the original. Five benefits on the left, a sample roadmap planner on the right */

export function RoadmapPlanner({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={cn(s.container, s.split)}>
        <div>
          <Kicker />
          <Heading />
          <Lead className={s.leadLeft} />
          <Soon />
          <BenefitList className={s.benefitsSpaced} />
        </div>

        <div className={s.planner}>
          <div className={s.plannerSide}>
            <p className={cn(s.eyebrow, s.plannerLabel)}>Your roadmap</p>
            {stages.map((stage, index) => (
              <div
                key={stage.name}
                className={cn(s.module, stage.state === "active" && s.moduleActive)}
                style={tone(stage.tone)}
              >
                <span className={s.moduleIcon}>
                  <Icon icon={stage.state === "done" ? Tick02Icon : stage.icon} />
                </span>
                <span>
                  {stage.name}
                  <small>
                    Stage {index + 1}
                    {stage.state === "done" && " · done"}
                    {stage.state === "active" && " · in progress"}
                  </small>
                </span>
              </div>
            ))}
          </div>
          <StageCard className={s.plannerMain} />
        </div>
      </div>
    </section>
  )
}

/* V2 · Versus: a flat checklist next to a Skillie roadmap, so the title reads at a glance */

const checklist = ["Learn JavaScript", "Learn React", "Build a portfolio", "Apply for jobs"]
const missing = ["No order", "No time estimates", "No idea where to learn", "No proof at the end"]

export function RoadmapVersus({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.versus}>
          <div className={s.checklist}>
            <p className={s.versusLabel}>A checklist</p>
            <ul className={s.checkItems}>
              {checklist.map((item) => (
                <li key={item}>
                  <span className={s.box} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <ul className={s.missing}>
              {missing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <span className={s.vs} aria-hidden="true">
            vs
          </span>

          <div className={s.roadmapSide}>
            <p className={s.versusLabel}>A Skillie roadmap</p>
            <BenefitList className={s.benefitsPlain} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* V3 · Annotated: the sample stage in the middle, with numbered notes tying each benefit to a part of it */

const notes = benefits.map((benefit, index) => ({ ...benefit, n: index + 1 }))

function Note({ note }: { note: (typeof notes)[number] }) {
  return (
    <li className={s.note} style={tone(note.tone)}>
      <span className={s.noteNum}>{note.n}</span>
      <div>
        <b>{note.title}</b>
        <p>{note.body}</p>
      </div>
    </li>
  )
}

export function RoadmapAnnotated({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.annotated}>
          <ol className={s.notesLeft}>
            {notes.slice(0, 3).map((note) => (
              <Note key={note.title} note={note} />
            ))}
          </ol>
          <StageCard numbered className={s.annotatedCard} />
          <ol className={s.notesRight} start={4}>
            {notes.slice(3).map((note) => (
              <Note key={note.title} note={note} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* V4 · Week: an indigo panel with a sample week that replans itself */

const week: { day: string; tasks: { name: string; time: string; moved?: boolean; missed?: boolean }[] }[] = [
  { day: "Mon", tasks: [{ name: "Functions", time: "40 min" }] },
  { day: "Tue", tasks: [] },
  { day: "Wed", tasks: [{ name: "Practice set", time: "25 min", missed: true }] },
  { day: "Thu", tasks: [{ name: "Language guide", time: "45 min" }] },
  { day: "Fri", tasks: [] },
  {
    day: "Sat",
    tasks: [
      { name: "Practice set", time: "25 min", moved: true },
      { name: "Coding challenge", time: "30 min" },
    ],
  },
  { day: "Sun", tasks: [] },
]

export function RoadmapWeek({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.weekPanel}>
          <div className={s.weekText}>
            <Kicker />
            <Heading />
            <Lead className={s.leadLeft} />
            <Soon className={s.soonDark} />
            <BenefitList className={s.benefitsDark} />
          </div>

          <div className={s.weekCard}>
            <div className={s.stageHead}>
              <div>
                <p className={s.eyebrow}>This week · Stage 2</p>
                <p className={s.stageTitle}>JavaScript core</p>
              </div>
              <span className={s.sampleTag}>Sample</span>
            </div>
            <ol className={s.days}>
              {week.map((day) => (
                <li key={day.day} className={cn(s.day, day.tasks.length === 0 && s.dayFree)}>
                  <span className={s.dayName}>{day.day}</span>
                  <div className={s.dayTasks}>
                    {day.tasks.length === 0 && <span className={s.rest}>Free</span>}
                    {day.tasks.map((task) => (
                      <span
                        key={task.name}
                        className={cn(s.task, task.missed && s.taskMissed, task.moved && s.taskMoved)}
                      >
                        <b>{task.name}</b>
                        <small>
                          {task.missed ? "Missed · moved" : task.moved ? "Moved here" : task.time}
                        </small>
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <p className={s.replan}>
              <HugeiconsIcon icon={RefreshIcon} size={15} strokeWidth={2} />
              Replanned: Wednesday&apos;s practice set moved to Saturday.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* V5 · Bento: five tiles, each with a tiny picture of its benefit */

const bars = [40, 0, 25, 45, 0, 55, 0]
const days = ["M", "T", "W", "T", "F", "S", "S"]

function Visual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className={s.chain}>
          {stages.map((stage) => (
            <span key={stage.name} className={cn(s.link, s[`link_${stage.state}`])}>
              {stage.state === "done" && <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.4} />}
              {stage.state === "next" && <HugeiconsIcon icon={SquareLock02Icon} size={12} strokeWidth={2} />}
              {stage.name}
            </span>
          ))}
        </div>
      )
    case 1:
      return (
        <div className={s.bars} aria-hidden="true">
          {bars.map((minutes, i) => (
            <span key={i} style={{ "--h": `${Math.max((minutes / 60) * 100, 6)}%` } as CSSProperties}>
              <i />
              {days[i]}
            </span>
          ))}
        </div>
      )
    case 2:
      return (
        <div className={s.miniResources}>
          {resources.slice(0, 2).map((item) => (
            <span key={item.name}>
              {item.name}
              <span className={item.price === "Free" ? s.priceFree : s.pricePaid}>{item.price}</span>
            </span>
          ))}
        </div>
      )
    case 3:
      return (
        <div className={s.move}>
          <span className={s.moveFrom}>Wed</span>
          <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} />
          <span className={s.moveTo}>Sat</span>
        </div>
      )
    default:
      return (
        <div className={s.proofs}>
          {proofs.map((proof) => (
            <span key={proof.label}>
              <Icon icon={proof.icon} size={14} />
              {proof.label}
            </span>
          ))}
        </div>
      )
  }
}

export function RoadmapBento({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ul className={s.bento}>
          {benefits.map((benefit, index) => (
            <li key={benefit.title} className={s.tile} style={tone(benefit.tone)}>
              <div className={s.tileTop}>
                <span className={s.benefitIcon}>
                  <Icon icon={benefit.icon} />
                </span>
                <span className={s.sampleTag}>Sample</span>
              </div>
              <div className={s.tileVisual}>
                <Visual index={index} />
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const roadmapVersions = [
  {
    id: "planner",
    name: "Planner",
    description:
      "The original. Five benefits on the left; a sample roadmap planner on the right with the stages and the “JavaScript core” stage open.",
    Component: RoadmapPlanner,
  },
  {
    id: "versus",
    name: "Versus",
    description:
      "A flat grey checklist (and what it lacks) next to a Skillie roadmap with its five benefits. Makes the title literal.",
    Component: RoadmapVersus,
  },
  {
    id: "annotated",
    name: "Annotated",
    description:
      "The sample stage card in the middle, with numbered notes on either side tying each benefit to the part of the card that shows it.",
    Component: RoadmapAnnotated,
  },
  {
    id: "week",
    name: "Week",
    description:
      "An indigo panel: benefits on the left, a sample week on the right that replans a missed task. Pairs with the Ticker and Orbit.",
    Component: RoadmapWeek,
  },
  {
    id: "bento",
    name: "Bento",
    description:
      "Five pastel tiles, each with a tiny picture of its benefit: a stage chain, a week of bars, free and paid labels, a moved day, proof chips.",
    Component: RoadmapBento,
  },
] as const

export type RoadmapVersion = (typeof roadmapVersions)[number]["id"]

/** The landing-page roadmap deep-dive, at `/#roadmap`. Pick a version from `roadmapVersions`. */
export function RoadmapSection({ version = "planner" }: { version?: RoadmapVersion }) {
  const { Component } = roadmapVersions.find((item) => item.id === version) ?? roadmapVersions[0]
  return <Component id="roadmap" />
}
