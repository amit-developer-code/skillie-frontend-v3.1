import type { CSSProperties } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowRight01Icon, ArrowRight02Icon, Flag02Icon } from "@hugeicons/core-free-icons"

import { LogoMark } from "@/components/logo"
import { cn } from "@/lib/utils"

import { StepSample } from "./samples"
import { Status } from "./status"
import { HowStepperTabs } from "./stepper"
import { num, steps, tone } from "./steps"
import s from "./how.module.css"

/** Every version takes the landing-page anchor (`/#how`) as `id`. */
type Props = { id?: string }

function Kicker() {
  return (
    <p className={s.kicker}>
      <b>02</b>
      <span>How it works</span>
    </p>
  )
}

function Heading() {
  return (
    <h2 className={s.h2}>
      Start with the job. <em>Work backwards.</em>
    </h2>
  )
}

function Lead({ className }: { className?: string }) {
  return (
    <p className={cn(s.lead, className)}>
      Five steps from a role you want to a profile that shows you&apos;re ready for it. Each step
      leaves you with something real.
    </p>
  )
}

function Head({ className }: { className?: string }) {
  return (
    <div className={cn(s.head, className)}>
      <div>
        <Kicker />
        <Heading />
      </div>
      <Lead />
    </div>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className={s.chips}>
      {items.map((chip) => (
        <span key={chip} className={s.chip}>
          {chip}
        </span>
      ))}
    </div>
  )
}

/* V1 · Timeline: the original. Five numbered nodes on one line, vertical on smaller screens */

export function HowTimeline({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.timeline}>
          {steps.map((step, index) => (
            <li key={step.title} className={cn(s.step, index > 2 && s.stepLater)}>
              <span className={s.stepNode}>{num(index)}</span>
              <span className={s.stepLabel}>Step {index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <Chips items={step.chips} />
              {step.live && <Status live={step.live} className={s.timelineStatus} />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V2 · Climb: an indigo panel with five stairs rising from “I want this job” to “Job-ready” */

export function HowClimb({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.climb}>
          <Head className={s.climbHead} />
          <ol className={s.stairs}>
            {steps.map((step, index) => (
              <li
                key={step.title}
                className={s.stairStep}
                style={{ ...tone(step.tone), "--i": index } as CSSProperties}
              >
                <div className={s.stairText}>
                  <span className={s.stairIcon}>
                    <HugeiconsIcon icon={step.icon} size={20} strokeWidth={1.8} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <div className={s.stair}>
                  <span className={s.stairNum}>{num(index)}</span>
                  <span className={s.stairLeaves}>{step.leaves}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className={s.climbEnds}>
            <span>Start: “I want this job”</span>
            <span className={s.climbFlag}>
              <HugeiconsIcon icon={Flag02Icon} size={16} strokeWidth={2} />
              Finish: job-ready
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* V3 · Stepper: interactive. Pick a step to see what you do, what you leave with and a sample */

export function HowStepper({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <HowStepperTabs />
      </div>
    </section>
  )
}

/* V4 · Index rows: ruled rows with huge serif numerals, for the Index menu and Editorial hero */

export function HowRows({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.rows}>
          {steps.map((step, index) => (
            <li key={step.title} className={s.row} style={tone(step.tone)}>
              <span className={s.rowNum}>{num(index)}</span>
              <div className={s.rowMain}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <div className={s.rowSide}>
                <p className={s.leaves}>
                  <span className={s.label}>You leave with</span>
                  {step.leaves}
                </p>
                <Status live={step.live} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V5 · Outputs: five cards, each with a sample of what the step leaves you with */

export function HowOutputs({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.outputs}>
          {steps.map((step, index) => (
            <li key={step.title} className={s.output} style={tone(step.tone)}>
              <div className={s.outputTop}>
                <span className={s.outputIcon}>
                  <HugeiconsIcon icon={step.icon} size={22} strokeWidth={1.8} />
                </span>
                <span className={s.outputNum}>Step {num(index)}</span>
              </div>
              <h3>{step.title}</h3>
              <p className={s.outputBody}>{step.body}</p>
              <StepSample index={index} className={s.outputSample} />
              <Status live={step.live} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V6 · Sticky split: the heading and a call to action stay put while big step cards scroll past */

export function HowSticky({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={cn(s.container, s.stickyGrid)}>
        <div className={s.stickyHead}>
          <Kicker />
          <Heading />
          <Lead className={s.stickyLead} />
          <Link href="/signup" className={s.btnPrimary}>
            Start with step 1
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
          </Link>
        </div>
        <ol className={s.stickyList}>
          {steps.map((step, index) => (
            <li key={step.title} className={s.stickyCard} style={tone(step.tone)}>
              <div className={s.stickyTop}>
                <span className={s.outputIcon}>
                  <HugeiconsIcon icon={step.icon} size={22} strokeWidth={1.8} />
                </span>
                <span className={s.stickyNum}>{num(index)}</span>
              </div>
              <h3>{step.title}</h3>
              <p className={s.stepBody}>{step.body}</p>
              <p className={s.stepDetail}>{step.detail}</p>
              <div className={s.stickyFoot}>
                <p className={s.leaves}>
                  <span className={s.label}>You leave with</span>
                  {step.leaves}
                </p>
                <Status live={step.live} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V7 · Chat: the five steps as a sample conversation between a learner and Skillie */

export function HowChat({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={cn(s.container, s.chatGrid)}>
        <div className={s.chatHead}>
          <Kicker />
          <Heading />
          <Lead className={s.stickyLead} />
        </div>
        <div className={s.chat}>
          <div className={s.chatBar}>
            <span className={s.chatDots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>Skillie</span>
            <span className={s.sampleTag}>Sample conversation</span>
          </div>
          <ol className={s.chatLog}>
            {steps.map((step, index) => (
              <li key={step.title} className={s.exchange} style={tone(step.tone)}>
                <p className={s.you}>
                  <span className={s.visuallyHidden}>You: </span>
                  {step.you}
                </p>
                <div className={s.reply}>
                  <span className={s.avatar}>
                    <LogoMark />
                  </span>
                  <div className={s.bubble}>
                    <p className={s.replyStep}>
                      Step {index + 1} · {step.title}
                    </p>
                    <p>{step.detail}</p>
                    <Status live={step.live} className={s.replyStatus} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* V8 · Route: a dashed road down the middle with the steps on alternate sides and a flag at the end */

export function HowRoute({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.route}>
          {steps.map((step, index) => (
            <li key={step.title} className={s.stop} style={tone(step.tone)}>
              <span className={s.stopPin}>{num(index)}</span>
              <div className={s.stopCard}>
                <span className={s.stopIcon}>
                  <HugeiconsIcon icon={step.icon} size={20} strokeWidth={1.8} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <p className={s.stopLeaves}>
                  <HugeiconsIcon icon={ArrowRight02Icon} size={14} strokeWidth={2} />
                  {step.leaves}
                </p>
                <Status live={step.live} />
              </div>
            </li>
          ))}
        </ol>
        <p className={s.routeEnd}>
          <span>
            <HugeiconsIcon icon={Flag02Icon} size={18} strokeWidth={2} />
          </span>
          <b>Job-ready</b>
        </p>
      </div>
    </section>
  )
}

/* V9 · From → To: where you start each step and what you have when it's done */

export function HowFromTo({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.ftLabels} aria-hidden="true">
          <span>Before</span>
          <span>The step</span>
          <span>After</span>
        </div>
        <ol className={s.ft}>
          {steps.map((step, index) => (
            <li key={step.title} className={s.ftRow} style={tone(step.tone)}>
              <p className={s.ftBefore}>
                <span className={s.ftMobile}>Before</span>
                {step.before}
              </p>
              <div className={s.ftStep}>
                <span className={s.ftNum}>{num(index)}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <span className={s.ftArrow} aria-hidden="true">
                  <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
                </span>
              </div>
              <div className={s.ftAfter}>
                <p>
                  <span className={s.ftMobile}>After</span>
                  {step.leaves}
                </p>
                <Status live={step.live} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V10 · Compact: one short band of five steps and a call to action, for a tighter page */

export function HowCompact({ id }: Props) {
  return (
    <section id={id} className={cn(s.section, s.compactSection)}>
      <div className={s.container}>
        <div className={s.compact}>
          <div className={s.compactHead}>
            <Kicker />
            <h2 className={s.compactTitle}>
              Five steps. <em>Each one leaves you with something real.</em>
            </h2>
          </div>
          <ol className={s.compactSteps}>
            {steps.map((step, index) => (
              <li key={step.title} style={tone(step.tone)}>
                <span className={s.compactIcon}>
                  <HugeiconsIcon icon={step.icon} size={20} strokeWidth={1.8} />
                </span>
                <span className={s.compactNum}>Step {index + 1}</span>
                <b>{step.short}</b>
                <small>{step.leaves}</small>
                {index < steps.length - 1 && (
                  <span className={s.compactArrow} aria-hidden="true">
                    <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} className={s.arrowRight} />
                    <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} className={s.arrowDown} />
                  </span>
                )}
              </li>
            ))}
          </ol>
          <div className={s.compactFoot}>
            <Status live="Resume Studio" />
            <p>Step 5 works today. The rest is coming soon.</p>
            <Link href="/signup" className={s.btnPrimary}>
              Get started
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export const howVersions = [
  {
    id: "timeline",
    name: "Timeline",
    description:
      "The original. Five numbered nodes on one line with chips under each step. Turns vertical on tablets and phones.",
    Component: HowTimeline,
  },
  {
    id: "climb",
    name: "Climb",
    description:
      "An indigo panel with five stairs rising from “I want this job” to “job-ready”. Each stair says what you leave with. Pairs with the Ticker.",
    Component: HowClimb,
  },
  {
    id: "stepper",
    name: "Stepper",
    description:
      "Interactive. A five-step wizard bar; each step opens a panel with the detail, what you leave with, its status and a sample.",
    Component: HowStepper,
  },
  {
    id: "rows",
    name: "Index rows",
    description:
      "Ruled rows with huge serif numerals, the step, what you leave with and whether it's live. Pairs with the Index menu and Editorial hero.",
    Component: HowRows,
  },
  {
    id: "outputs",
    name: "Outputs",
    description:
      "Five cards, three over two, each with a small sample of what the step leaves you with: a role, a skill gap, a week plan, evidence, a resume.",
    Component: HowOutputs,
  },
  {
    id: "sticky",
    name: "Sticky split",
    description:
      "The heading and a “Start with step 1” button stay pinned on the left while five big step cards scroll past on the right.",
    Component: HowSticky,
  },
  {
    id: "chat",
    name: "Chat",
    description:
      "The five steps as a sample conversation: the learner asks, Skillie answers with the step, its detail and whether it's live.",
    Component: HowChat,
  },
  {
    id: "route",
    name: "Route",
    description:
      "A dashed road down the middle with the steps on alternate sides and a “Job-ready” flag at the end. Road on the left on phones.",
    Component: HowRoute,
  },
  {
    id: "fromto",
    name: "From → To",
    description:
      "Three columns: where you start each step, the step itself, and what you have when it's done.",
    Component: HowFromTo,
  },
  {
    id: "compact",
    name: "Compact band",
    description:
      "One short band: five steps with arrows, a “Live now: Resume Studio” note and a Get started button. For a tighter page.",
    Component: HowCompact,
  },
] as const

export type HowVersion = (typeof howVersions)[number]["id"]

/** The landing-page “How it works” section, at `/#how`. Pick a version from `howVersions`. */
export function HowSection({ version = "timeline" }: { version?: HowVersion }) {
  const { Component } = howVersions.find((item) => item.id === version) ?? howVersions[0]
  return <Component id="how" />
}
