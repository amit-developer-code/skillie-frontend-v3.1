import type { CSSProperties } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowRight01Icon, Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { num, pillars, tone } from "./data"
import { PillarExplorer } from "./explorer"
import s from "./pillars.module.css"

/** Every version takes the landing-page anchor (`/#pillars`) as `id`. */
type Props = { id?: string }

function Kicker() {
  return (
    <p className={s.kicker}>
      <b>01</b>
      <span>The product</span>
    </p>
  )
}

function Heading() {
  return (
    <h2 className={s.h2}>
      Everything between “I want this job” and <em>“I&apos;m ready for it.”</em>
    </h2>
  )
}

function Lead({ className }: { className?: string }) {
  return (
    <p className={cn(s.lead, className)}>
      Six connected parts. Each one feeds the next, so learning turns into evidence and evidence
      turns into a stronger application.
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
      <Lead />
    </div>
  )
}

/** "Live now: …" for the part that exists today, "Coming soon" for the rest. */
function Status({ live }: { live?: string }) {
  return live ? (
    <span className={s.status}>
      <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} />
      Live now: {live}
    </span>
  ) : (
    <span className={cn(s.status, s.statusSoon)}>
      <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
      Coming soon
    </span>
  )
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className={s.checks}>
      {items.map((item) => (
        <li key={item}>
          <span>
            <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

function YouGet({ children }: { children: string }) {
  return (
    <p className={s.youGet}>
      <span className={s.label}>You get</span>
      {children}
    </p>
  )
}

/* V1 · Cards: six pastel cards, 3 × 2 */

export function PillarsCards({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.cards}>
          {pillars.map((pillar) => (
            <article key={pillar.name} className={s.card} style={tone(pillar.tone)}>
              <span className={s.icon}>
                <HugeiconsIcon icon={pillar.icon} size={24} strokeWidth={1.8} />
              </span>
              <h3>{pillar.name}</h3>
              <p className={s.summary}>{pillar.summary}</p>
              <Checks items={pillar.features} />
              <YouGet>{pillar.output}</YouGet>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* V2 · Bento: mixed sizes, with the live part (Prepare) on an indigo tile */

export function PillarsBento({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.bento}>
          {pillars.map((pillar, index) => {
            // Rows read: Discover Discover Learn / Practice Evaluate Evaluate / Prepare Prepare Grow
            const wide = index === 0 || index === 3 || index === 4
            const live = Boolean(pillar.live)
            return (
              <article
                key={pillar.name}
                className={cn(s.bentoTile, wide && s.bentoWide, live && s.bentoLive)}
                style={tone(pillar.tone)}
              >
                <div className={s.bentoMain}>
                  <div className={s.bentoTop}>
                    <span className={s.icon}>
                      <HugeiconsIcon icon={pillar.icon} size={24} strokeWidth={1.8} />
                    </span>
                    {live ? (
                      <span className={s.status}>
                        <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} />
                        Live now: {pillar.live}
                      </span>
                    ) : (
                      <span className={s.bentoNum}>{num(index)}</span>
                    )}
                  </div>
                  <h3>{pillar.name}</h3>
                  <p className={s.summary}>{pillar.summary}</p>
                  {live && (
                    <Link href="/signup" className={s.bentoCta}>
                      Build your resume
                      <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                    </Link>
                  )}
                </div>
                <div className={s.bentoSide}>
                  <Checks items={pillar.features} />
                  <YouGet>{pillar.output}</YouGet>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* V3 · Index rows: ruled rows with huge serif names, to match the Index menu */

export function PillarsRows({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.rows}>
          {pillars.map((pillar, index) => (
            <li key={pillar.name} className={s.row} style={tone(pillar.tone)}>
              <span className={s.rowNum}>{num(index)}</span>
              <div>
                <h3 className={s.rowName}>
                  <span className={s.rowIcon}>
                    <HugeiconsIcon icon={pillar.icon} size={20} strokeWidth={1.8} />
                  </span>
                  {pillar.name}
                </h3>
                <p className={s.summary}>{pillar.summary}</p>
              </div>
              <Checks items={pillar.features} />
              <YouGet>{pillar.output}</YouGet>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V4 · Explorer (interactive part in explorer.tsx) */

export function PillarsExplorer({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <PillarExplorer />
      </div>
    </section>
  )
}

/* V5 · Cycle: the six snake across two rows, and Grow loops back to Discover */

const arrows = ["right", "right", "down", "left", "left", "up"] as const

export function PillarsCycle({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.cycle}>
          {pillars.map((pillar, index) => (
            <li key={pillar.name} className={s.cycleCard} style={tone(pillar.tone)}>
              <div className={s.cycleTop}>
                <span className={s.icon}>
                  <HugeiconsIcon icon={pillar.icon} size={22} strokeWidth={1.8} />
                </span>
                <span className={s.bentoNum}>{num(index)}</span>
              </div>
              <h3>{pillar.name}</h3>
              <p className={s.summary}>{pillar.summary}</p>
              <p className={s.cycleFeatures}>{pillar.features.join(" · ")}</p>
              <YouGet>{pillar.output}</YouGet>
              <span className={cn(s.arrow, s[`arrow-${arrows[index]}`])} aria-hidden="true">
                <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2.2} />
              </span>
            </li>
          ))}
        </ol>
        <p className={s.cycleNote}>
          <span className={s.cycleLoop} aria-hidden="true">
            ↻
          </span>
          Grow feeds the next Discover. When you&apos;re ready for a new role, the loop starts again.
        </p>
      </div>
    </section>
  )
}

/* V6 · Midnight: glass cards on a dark indigo panel, to sit with the Ticker */

export function PillarsMidnight({ id }: Props) {
  return (
    <section id={id} className={s.midnight}>
      <div className={s.midPanel}>
        <div className={s.container}>
          <Head />
          <div className={s.midGrid}>
            {pillars.map((pillar, index) => (
              <article key={pillar.name} className={s.midCard} style={tone(pillar.tone)}>
                <div className={s.bentoTop}>
                  <span className={s.midIcon}>
                    <HugeiconsIcon icon={pillar.icon} size={22} strokeWidth={1.8} />
                  </span>
                  {pillar.live ? <Status live={pillar.live} /> : <span className={s.midNum}>{num(index)}</span>}
                </div>
                <h3>{pillar.name}</h3>
                <p className={s.summary}>{pillar.summary}</p>
                <Checks items={pillar.features} />
                <YouGet>{pillar.output}</YouGet>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* V7 · Accordion: native <details>, one open at a time, no JavaScript */

export function PillarsAccordion({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={cn(s.container, s.accGrid)}>
        <div className={s.accHead}>
          <Kicker />
          <Heading />
          <Lead className={s.leadStacked} />
        </div>
        <div className={s.acc}>
          {pillars.map((pillar, index) => (
            <details
              key={pillar.name}
              name="pillars"
              className={s.accItem}
              style={tone(pillar.tone)}
              open={index === 0}
            >
              <summary>
                <span className={s.accIcon}>
                  <HugeiconsIcon icon={pillar.icon} size={22} strokeWidth={1.8} />
                </span>
                <span className={s.accTitle}>
                  <span className={s.accNum}>{num(index)}</span>
                  <span className={s.accName}>{pillar.name}</span>
                  <span className={s.accSummary}>{pillar.summary}</span>
                </span>
                <span className={s.chevron} aria-hidden="true">
                  <HugeiconsIcon icon={ArrowDown01Icon} size={18} strokeWidth={2} />
                </span>
              </summary>
              <div className={s.accBody}>
                <Checks items={pillar.features} />
                <div className={s.accSide}>
                  <YouGet>{pillar.output}</YouGet>
                  <Status live={pillar.live} />
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* V8 · Stacked cards: each card sticks and the next slides over it */

export function PillarsStack({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.stack}>
          {pillars.map((pillar, index) => (
            <li
              key={pillar.name}
              className={s.stackCard}
              style={{ ...tone(pillar.tone), "--i": index } as CSSProperties}
            >
              <div className={s.stackMain}>
                <span className={s.stackNum}>
                  {num(index)} / {num(pillars.length - 1)}
                </span>
                <span className={s.icon}>
                  <HugeiconsIcon icon={pillar.icon} size={26} strokeWidth={1.8} />
                </span>
                <h3>{pillar.name}</h3>
                <p className={s.stackSummary}>{pillar.summary}</p>
              </div>
              <div className={s.stackSide}>
                <Checks items={pillar.features} />
                <YouGet>{pillar.output}</YouGet>
                <Status live={pillar.live} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V9 · Orbit: the six around a hub, clockwise from Discover */

export function PillarsOrbit({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.orbit}>
          <div className={s.hub}>
            <span className={s.hubLabel}>Your target role</span>
            <span className={s.hubTitle}>
              Job-<em>ready</em>
            </span>
            <span className={s.hubLoop}>Six parts, one loop</span>
          </div>
          {pillars.map((pillar, index) => (
            <article key={pillar.name} className={s.orbitCard} style={tone(pillar.tone)}>
              <div className={s.cycleTop}>
                <span className={s.orbitIcon}>
                  <HugeiconsIcon icon={pillar.icon} size={20} strokeWidth={1.8} />
                </span>
                <span className={s.bentoNum}>{num(index)}</span>
              </div>
              <h3>{pillar.name}</h3>
              <p className={s.orbitSummary}>{pillar.summary}</p>
              <YouGet>{pillar.output}</YouGet>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* V10 · Spec table: every pillar side by side; cards on phones */

export function PillarsTable({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <table className={s.table}>
          <caption className="sr-only">The six career pillars and what each one gives you</caption>
          <thead>
            <tr>
              <th scope="col">Pillar</th>
              <th scope="col">What it does</th>
              <th scope="col">Features</th>
              <th scope="col">You get</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {pillars.map((pillar, index) => (
              <tr key={pillar.name} style={tone(pillar.tone)}>
                <th scope="row">
                  <span className={s.tableName}>
                    <span className={s.orbitIcon}>
                      <HugeiconsIcon icon={pillar.icon} size={20} strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className={s.bentoNum}>{num(index)}</span>
                      {pillar.name}
                    </span>
                  </span>
                </th>
                <td data-label="What it does">{pillar.summary}</td>
                <td data-label="Features">
                  <ul className={s.tableList}>
                    {pillar.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </td>
                <td data-label="You get" className={s.tableGet}>
                  {pillar.output}
                </td>
                <td data-label="Status">
                  <Status live={pillar.live} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* Registry and picker */

export const pillarsVersions = [
  {
    id: "cards",
    name: "Cards",
    description:
      "The original. Six pastel cards in a 3 × 2 grid, each with an icon, summary, three features and a “You get” line.",
    Component: PillarsCards,
  },
  {
    id: "bento",
    name: "Bento",
    description:
      "Mixed tile sizes. Prepare, the part that's live today, sits on an indigo tile with a “Build your resume” link.",
    Component: PillarsBento,
  },
  {
    id: "rows",
    name: "Index rows",
    description:
      "Ruled rows: number, huge serif name, features and “You get” side by side. Pairs with the Index menu and Editorial hero.",
    Component: PillarsRows,
  },
  {
    id: "explorer",
    name: "Explorer",
    description:
      "Interactive. Six icon tabs; each opens a panel with features, what you get and whether it's live yet.",
    Component: PillarsExplorer,
  },
  {
    id: "cycle",
    name: "Cycle",
    description:
      "The six snake across two rows with arrows between them, and Grow loops back to Discover for the next role.",
    Component: PillarsCycle,
  },
  {
    id: "midnight",
    name: "Midnight",
    description:
      "A dark indigo panel with glass cards and pastel icons. Sits well with the indigo Ticker above it.",
    Component: PillarsMidnight,
  },
  {
    id: "accordion",
    name: "Accordion",
    description:
      "The heading stays on the left; six expandable rows on the right, one open at a time. Built on native <details>, no JavaScript.",
    Component: PillarsAccordion,
  },
  {
    id: "stack",
    name: "Stacked cards",
    description:
      "Big full-width cards that stick as you scroll, each one sliding over the last.",
    Component: PillarsStack,
  },
  {
    id: "orbit",
    name: "Orbit",
    description:
      "The six placed clockwise on a dashed ring around a “Your target role → Job-ready” hub. A plain list on tablets and phones.",
    Component: PillarsOrbit,
  },
  {
    id: "table",
    name: "Spec table",
    description:
      "A real table: pillar, what it does, features, what you get and whether it's live. Turns into labelled cards on phones.",
    Component: PillarsTable,
  },
] as const

export type PillarsVersion = (typeof pillarsVersions)[number]["id"]

/** The landing-page six career pillars, at `/#pillars`. Pick a version from `pillarsVersions`. */
export function PillarsSection({ version = "cards" }: { version?: PillarsVersion }) {
  const { Component } = pillarsVersions.find((item) => item.id === version) ?? pillarsVersions[0]
  return <Component id="pillars" />
}
