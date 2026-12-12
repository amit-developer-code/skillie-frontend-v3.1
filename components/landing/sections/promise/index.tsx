import type { CSSProperties } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Flag01Icon, SparklesIcon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { answers, num, tone, type Tone } from "./answers"
import s from "./promise.module.css"
import { PromiseTabs } from "./tabs"

function Heading({ className }: { className?: string }) {
  return (
    <h2 className={cn(s.h2, className)}>
      From a career ambition to <span className={s.nowrap}>job-ready,</span>{" "}
      <em>in six answers.</em>
    </h2>
  )
}

function Kicker() {
  return (
    <p className={s.kicker}>
      <b>6</b>
      <span>Six answers</span>
    </p>
  )
}

function Head() {
  return (
    <div className={s.head}>
      <div>
        <Kicker />
        <Heading />
      </div>
      <p className={s.lead}>
        Each answer builds on the one before it, for the job you picked. You always know what
        comes next.
      </p>
    </div>
  )
}

/* V1 · Strip: one white card with six columns, tucked under the hero */

export function PromiseStrip() {
  return (
    <section className={s.strip}>
      <div className={s.container}>
        <h2 className="sr-only">
          From a career ambition to job-ready, in six answers
        </h2>
        <ol className={s.stripList}>
          {answers.map((item, index) => (
            <li key={item.title}>
              <span className={s.mono}>{num(index)}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V2 · Q&A rows: ruled editorial rows, to match the Editorial hero */

export function PromiseRows() {
  return (
    <section className={s.rows}>
      <div className={s.container}>
        <Head />
        <ol className={s.rowList}>
          {answers.map((item, index) => (
            <li key={item.title}>
              <span className={s.mono}>{num(index)}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V3 · Pastel tiles */

export function PromiseTiles() {
  return (
    <section className={s.tiles}>
      <div className={s.container}>
        <Head />
        <ol className={s.tileGrid}>
          {answers.map((item, index) => (
            <li key={item.title} className={s.tile} style={tone(item.tone)}>
              <div className={s.tileTop}>
                <span className={s.tileIcon}>
                  <HugeiconsIcon icon={item.icon} size={24} strokeWidth={1.8} />
                </span>
                <span className={s.mono}>{num(index)}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V4 · Ticker: the six answers scroll past on an indigo band */

function TickerList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ol className={s.copy} aria-hidden={hidden || undefined}>
      {answers.map((item, index) => (
        <li key={item.title}>
          <HugeiconsIcon icon={SparklesIcon} size={20} strokeWidth={1.8} />
          <span className={s.mono}>{num(index)}</span>
          <span className={s.tickerTitle}>{item.title}</span>
          <span className={s.tickerBody}>{item.body}</span>
        </li>
      ))}
    </ol>
  )
}

export function PromiseTicker() {
  return (
    <section className={s.ticker}>
      <h2 className="sr-only">
        From a career ambition to job-ready, in six answers
      </h2>
      <div className={s.band}>
        <div className={s.viewport}>
          <div className={s.track}>
            <TickerList />
            <TickerList hidden />
          </div>
        </div>
      </div>
      <p className={s.tickerNote}>From a career ambition to job-ready, in six answers.</p>
    </section>
  )
}

/* V5 · Path: six connected steps in two halves */

const groups: { label: string; tone: Tone; start: number }[] = [
  { label: "Get the skills", tone: "lilac", start: 0 },
  { label: "Get the job", tone: "mint", start: 3 },
]

export function PromisePath() {
  return (
    <section className={s.path}>
      <div className={s.container}>
        <div className={s.headCentered}>
          <Kicker />
          <Heading />
        </div>
        <div className={s.pathGroups}>
          {groups.map((group) => (
            <div key={group.label} style={tone(group.tone)}>
              <p className={s.groupLabel}>{group.label}</p>
              <ol className={s.groupSteps} start={group.start + 1}>
                {answers.slice(group.start, group.start + 3).map((item, offset) => (
                  <li key={item.title}>
                    <span className={s.node}>
                      <span className={s.mono}>{num(group.start + offset)}</span>
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* V6 · Sticky split: the heading stays while the six cards scroll past */

export function PromiseSticky() {
  return (
    <section className={s.sticky}>
      <div className={cn(s.container, s.stickyGrid)}>
        <div className={s.stickyHead}>
          <Kicker />
          <Heading />
          <p className={s.stickyLead}>
            Each answer builds on the one before it, for the job you picked. You always know what
            comes next.
          </p>
          <Link href="/signup" className={s.textLink}>
            Start with the first answer
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
          </Link>
        </div>
        <ol className={s.stickyList}>
          {answers.map((item, index) => (
            <li key={item.title} style={tone(item.tone)}>
              <span className={s.stickyNum}>{num(index)}</span>
              <div>
                <span className={s.stickyIcon}>
                  <HugeiconsIcon icon={item.icon} size={22} strokeWidth={1.8} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V7 · Tabs (interactive part in tabs.tsx) */

export function PromiseTabsSection() {
  return (
    <section className={s.tabs}>
      <div className={s.container}>
        <Head />
        <PromiseTabs />
      </div>
    </section>
  )
}

/* V8 · Outline numerals */

export function PromiseOutline() {
  return (
    <section className={s.outline}>
      <div className={s.container}>
        <Head />
        <ol className={s.outlineGrid}>
          {answers.map((item, index) => (
            <li key={item.title}>
              <span className={s.bigNum} aria-hidden="true">
                {num(index)}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V9 · Question → answer: what a learner asks, and what Skillie gives back */

export function PromiseQuestions() {
  return (
    <section className={s.qa}>
      <div className={s.container}>
        <div className={s.headCentered}>
          <Kicker />
          <Heading />
        </div>
        <div className={s.qaLabels} aria-hidden="true">
          <span>You ask</span>
          <span>Skillie answers</span>
        </div>
        <ol className={s.qaList}>
          {answers.map((item) => (
            <li key={item.title} style={tone(item.tone)}>
              <p className={s.ask}>&ldquo;{item.question}&rdquo;</p>
              <span className={s.qaArrow} aria-hidden="true">
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </span>
              <div className={s.answer}>
                <span className={s.answerIcon}>
                  <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V10 · Stairs: six steps climbing from a career ambition to job-ready */

export function PromiseStairs() {
  return (
    <section className={s.stairs}>
      <div className={s.container}>
        <Head />
        <ol className={s.stairList}>
          {answers.map((item, index) => (
            <li key={item.title} style={{ ...tone(item.tone), "--step": index } as CSSProperties}>
              <div className={s.stairText}>
                <span className={s.mono}>{num(index)}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <span className={s.bar} aria-hidden="true">
                {index === answers.length - 1 && (
                  <HugeiconsIcon icon={Flag01Icon} size={22} strokeWidth={1.8} />
                )}
              </span>
            </li>
          ))}
        </ol>
        <p className={s.stairEnds} aria-hidden="true">
          <span>Career ambition</span>
          <span>Job-ready</span>
        </p>
      </div>
    </section>
  )
}

/* Registry and picker */

export const promiseVersions = [
  {
    id: "strip",
    name: "Strip",
    description:
      "The original. One white card split into six columns, tucked under the hero, with the heading for screen readers only.",
    Component: PromiseStrip,
  },
  {
    id: "rows",
    name: "Q&A rows",
    description:
      "Visible heading, then the six answers as large serif rows between ink rules, in two columns. Pairs with the Editorial hero.",
    Component: PromiseRows,
  },
  {
    id: "tiles",
    name: "Pastel tiles",
    description: "Six pastel tiles in a 3 × 2 grid, each with an icon, a number and the answer.",
    Component: PromiseTiles,
  },
  {
    id: "ticker",
    name: "Ticker",
    description:
      "An indigo band where the six answers scroll past. Pauses on hover; stands still and wraps for people who prefer less motion.",
    Component: PromiseTicker,
  },
  {
    id: "path",
    name: "Path",
    description:
      "Six numbered nodes on one line, grouped as “Get the skills” and “Get the job”. Turns vertical on tablets and phones.",
    Component: PromisePath,
  },
  {
    id: "sticky",
    name: "Sticky split",
    description:
      "The heading and a link stay on the left while six large numbered cards scroll past on the right.",
    Component: PromiseSticky,
  },
  {
    id: "tabs",
    name: "Tabs",
    description:
      "Interactive. Pick one of the six answers to see what it means, what you get and whether it's live yet.",
    Component: PromiseTabsSection,
  },
  {
    id: "outline",
    name: "Outline numerals",
    description: "Oversized outlined serif numbers over each answer, in a ruled 3 × 2 grid.",
    Component: PromiseOutline,
  },
  {
    id: "questions",
    name: "Question → answer",
    description:
      "Each row pairs the question a learner asks (“What should I learn?”) with Skillie's answer.",
    Component: PromiseQuestions,
  },
  {
    id: "stairs",
    name: "Stairs",
    description:
      "Six bars climbing from “Career ambition” to “Job-ready”. On phones the bars turn sideways.",
    Component: PromiseStairs,
  },
] as const

export type PromiseVersion = (typeof promiseVersions)[number]["id"]

/** The landing-page six-step promise. Pick a version from `promiseVersions`. */
export function PromiseSection({ version = "strip" }: { version?: PromiseVersion }) {
  const { Component } = promiseVersions.find((item) => item.id === version) ?? promiseVersions[0]
  return <Component />
}
