import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  ArrowUp01Icon,
  CheckmarkCircle02Icon,
  CircleIcon,
} from "@hugeicons/core-free-icons"

import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"

import { answers } from "../promise/answers"

import { BLURB, columns, COPYRIGHT, TAGLINE, type FooterLink } from "./data"
import s from "./versions.module.css"

/** Every version takes an optional anchor as `id`. */
type Props = { id?: string }

/* Shared pieces */

function Brand({ className }: { className?: string }) {
  return (
    <div className={cn(s.brand, className)}>
      <Link href="/" aria-label="Skillie home" className={s.logoLink}>
        <Logo className={s.logo} />
      </Link>
      <p>{BLURB}</p>
    </div>
  )
}

/** A link, or plain text with a "Soon" tag when the page doesn't exist yet. */
function Item({ link }: { link: FooterLink }) {
  return link.href ? (
    <Link href={link.href} className={s.link}>
      {link.label}
    </Link>
  ) : (
    <span className={s.noLink}>
      {link.label}
      <span className={s.soon}>Soon</span>
    </span>
  )
}

function Column({ column, className }: { column: (typeof columns)[number]; className?: string }) {
  return (
    <nav aria-label={column.title} className={cn(s.col, className)}>
      <h3>{column.title}</h3>
      <ul>
        {column.links.map((link) => (
          <li key={link.label}>
            <Item link={link} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Bottom({ children }: { children?: React.ReactNode }) {
  return (
    <div className={s.bottom}>
      <span>{COPYRIGHT}</span>
      {children ?? <span>{TAGLINE}</span>}
    </div>
  )
}

/* V1 · Columns: the original. Logo and line on the left, three link columns, a thin bottom bar */

export function FooterColumns({ id }: Props) {
  return (
    <footer id={id} className={s.footer}>
      <div className={s.container}>
        <div className={s.grid}>
          <Brand />
          {columns.map((column) => (
            <Column key={column.title} column={column} />
          ))}
        </div>
        <Bottom />
      </div>
    </footer>
  )
}

/* V2 · Big tagline: the columns on top, then "Your skills. Your story. Your next step." set huge across the bottom */

export function FooterTagline({ id }: Props) {
  return (
    <footer id={id} className={cn(s.footer, s.footerTall)}>
      <div className={s.container}>
        <div className={s.grid}>
          <Brand />
          {columns.map((column) => (
            <Column key={column.title} column={column} />
          ))}
        </div>
        <p className={s.giant} aria-hidden="true">
          Your skills. <em>Your story.</em> Your next step.
        </p>
        <Bottom>
          <a href="#top" className={s.toTop}>
            Back to top
            <HugeiconsIcon icon={ArrowUp01Icon} size={14} strokeWidth={2} />
          </a>
        </Bottom>
      </div>
    </footer>
  )
}

/* V3 · Account strip: a slim sign-up and log-in strip above the columns */

export function FooterStrip({ id }: Props) {
  return (
    <footer id={id} className={s.footer}>
      <div className={s.container}>
        <div className={s.strip}>
          <div>
            <b>Start your career story, free.</b>
            <span>Resume Studio is live now. Roadmaps, practice and the rest are on the way.</span>
          </div>
          <div className={s.stripActions}>
            <Link href="/login" className={s.btnGhost}>
              Log in
            </Link>
            <Link href="/signup" className={s.btnLight}>
              Sign up
              <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
        <div className={s.grid}>
          <Brand />
          {columns.map((column) => (
            <Column key={column.title} column={column} />
          ))}
        </div>
        <Bottom />
      </div>
    </footer>
  )
}

/* V4 · Compact: one short band. Logo and copyright on one line, each column as a single inline row */

export function FooterCompact({ id }: Props) {
  return (
    <footer id={id} className={cn(s.footer, s.footerCompact)}>
      <div className={s.container}>
        <div className={s.compactTop}>
          <Brand className={s.brandRow} />
          <span className={s.compactTag}>{TAGLINE}</span>
        </div>
        <div className={s.rows}>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className={s.row}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Item link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <Bottom>
          <span>Made for learners who want proof, not promises.</span>
        </Bottom>
      </div>
    </footer>
  )
}

/* V5 · Panels: each column in its own soft panel with an icon, the brand panel larger */

export function FooterPanels({ id }: Props) {
  return (
    <footer id={id} className={s.footer}>
      <div className={s.container}>
        <div className={s.panels}>
          <div className={cn(s.panel, s.panelBrand)}>
            <Brand />
            <p className={s.panelTag}>{TAGLINE}</p>
          </div>
          {columns.map((column) => (
            <div key={column.title} className={s.panel}>
              <span className={s.panelIcon}>
                <HugeiconsIcon icon={column.icon} size={18} strokeWidth={1.8} />
              </span>
              <Column column={column} />
            </div>
          ))}
        </div>
        <Bottom />
      </div>
    </footer>
  )
}

/* V6 · Wordmark: the columns, then "Skillie" set so large it's cut off by the bottom edge */

export function FooterWordmark({ id }: Props) {
  return (
    <footer id={id} className={cn(s.footer, s.footerWord)}>
      <div className={s.container}>
        <div className={s.grid}>
          <Brand />
          {columns.map((column) => (
            <Column key={column.title} column={column} />
          ))}
        </div>
        <Bottom />
      </div>
      <p className={s.word} aria-hidden="true">
        Skillie
      </p>
    </footer>
  )
}

/* V7 · Path: the six questions Skillie answers, as one line, with what's live today */

export function FooterPath({ id }: Props) {
  return (
    <footer id={id} className={s.footer}>
      <div className={s.container}>
        <div className={s.pathHead}>
          <h2>Six questions, one place to answer them.</h2>
          <Link href="/signup" className={s.btnLight}>
            Get started
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
          </Link>
        </div>
        <ol className={s.path}>
          {answers.map((answer, index) => (
            <li key={answer.title} className={answer.live ? s.pathLive : undefined}>
              <span className={s.pathNum}>{String(index + 1).padStart(2, "0")}</span>
              <b>{answer.title}</b>
              <span className={answer.live ? s.live : s.soon}>{answer.live ? `Live: ${answer.live}` : "Soon"}</span>
            </li>
          ))}
        </ol>
        <div className={s.grid}>
          <Brand />
          {columns.map((column) => (
            <Column key={column.title} column={column} />
          ))}
        </div>
        <Bottom />
      </div>
    </footer>
  )
}

/* V8 · Sign-off: a short note from the team on a paper card, the columns beside it */

export function FooterNote({ id }: Props) {
  return (
    <footer id={id} className={s.footer}>
      <div className={s.container}>
        <div className={s.noteGrid}>
          <div className={s.note}>
            <p className={s.noteText}>
              Thanks for reading this far. We&rsquo;re building Skillie one step at a time.{" "}
              <mark>Resume Studio is live</mark> today; roadmaps, practice and the rest are on the way.
            </p>
            <p className={s.noteSign}>The Skillie team</p>
          </div>
          <div className={s.noteCols}>
            {columns.map((column) => (
              <Column key={column.title} column={column} />
            ))}
          </div>
        </div>
        <Bottom>
          <Link href="/" aria-label="Skillie home" className={s.logoLink}>
            <Logo className={s.logoSmall} />
          </Link>
        </Bottom>
      </div>
    </footer>
  )
}

/* V9 · Quest: the end of the page as a finished quest, with the next real steps */

const quest = [
  { label: "Find out what Skillie is", done: true },
  { label: "Create your free account", href: "/signup" },
  { label: "Pick a target role", soon: true },
]

export function FooterQuest({ id }: Props) {
  return (
    <footer id={id} className={s.footer}>
      <div className={s.container}>
        <div className={s.quest}>
          <div>
            <p className={s.questKicker}>Quest · End of the page</p>
            <h2>You made it to the bottom.</h2>
            <p className={s.questFair}>Scrolling earns no XP. Real progress does.</p>
          </div>
          <ul className={s.questList}>
            {quest.map((step) => (
              <li key={step.label} className={step.done ? s.questDone : undefined}>
                <HugeiconsIcon
                  icon={step.done ? CheckmarkCircle02Icon : CircleIcon}
                  size={20}
                  strokeWidth={1.8}
                />
                <span>
                  {step.label}
                  {step.done && <span className={s.srOnly}> (done)</span>}
                </span>
                {step.href && (
                  <Link href={step.href} className={s.questGo}>
                    Start
                    <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
                  </Link>
                )}
                {step.soon && <span className={s.soon}>Soon</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className={s.grid}>
          <Brand />
          {columns.map((column) => (
            <Column key={column.title} column={column} />
          ))}
        </div>
        <Bottom />
      </div>
    </footer>
  )
}

/* V10 · Light card: no dark band. A soft lilac card inset from the page edges */

export function FooterLight({ id }: Props) {
  return (
    <footer id={id} className={s.lightWrap}>
      <div className={s.container}>
        <div className={s.lightCard}>
          <div className={s.grid}>
            <div className={s.brand}>
              <Link href="/" aria-label="Skillie home" className={s.logoLink}>
                <Logo className={s.logoColor} />
              </Link>
              <p>{BLURB}</p>
            </div>
            {columns.map((column) => (
              <Column key={column.title} column={column} />
            ))}
          </div>
          <Bottom />
        </div>
      </div>
    </footer>
  )
}

/* V11 · Note and wordmark: the sign-off note beside the columns, then "Skillie" cut off by the bottom edge */

export function FooterNoteWordmark({ id }: Props) {
  return (
    <footer id={id} className={cn(s.footer, s.footerWord)}>
      <div className={s.container}>
        <div className={s.noteGrid}>
          <div className={s.note}>
            <p className={s.noteText}>
              Thanks for reading this far. We&rsquo;re building Skillie one step at a time.{" "}
              <mark>Resume Studio is live</mark> today; roadmaps, practice and the rest are on the way.
            </p>
            <p className={s.noteSign}>The Skillie team</p>
          </div>
          <div className={s.noteCols}>
            {columns.map((column) => (
              <Column key={column.title} column={column} />
            ))}
          </div>
        </div>
        <Bottom />
      </div>
      <p className={s.word} aria-hidden="true">
        Skillie
      </p>
    </footer>
  )
}

export const footerVersions = [
  {
    id: "columns",
    name: "Columns",
    description:
      "The original. White logo and “Career preparation that turns learning into proof.”, then Product, Community and Company columns and a thin bottom bar.",
    Component: FooterColumns,
  },
  {
    id: "tagline",
    name: "Big tagline",
    description:
      "The columns on top, then “Your skills. Your story. Your next step.” set huge across the bottom, with a back-to-top link.",
    Component: FooterTagline,
  },
  {
    id: "strip",
    name: "Account strip",
    description:
      "A slim strip above the columns: “Start your career story, free.” with Log in and Sign up buttons.",
    Component: FooterStrip,
  },
  {
    id: "compact",
    name: "Compact",
    description: "One short band: logo and tagline on one line, each column as a single inline row of links.",
    Component: FooterCompact,
  },
  {
    id: "panels",
    name: "Panels",
    description: "Each column in its own soft panel with an icon, and a larger brand panel with the tagline.",
    Component: FooterPanels,
  },
  {
    id: "wordmark",
    name: "Wordmark",
    description: "The columns, then “Skillie” set so large the bottom edge cuts it off.",
    Component: FooterWordmark,
  },
  {
    id: "path",
    name: "Path",
    description:
      "The six questions from the promise section as one numbered line, each marked Live or Soon, with a Get started button. Columns below.",
    Component: FooterPath,
  },
  {
    id: "note",
    name: "Sign-off note",
    description:
      "A short note from the team on a paper card: Resume Studio is live, the rest is on the way. Columns beside it.",
    Component: FooterNote,
  },
  {
    id: "quest",
    name: "Quest",
    description:
      "The end of the page as a finished quest: what's done, what's next (sign up), what's coming. “Scrolling earns no XP. Real progress does.”",
    Component: FooterQuest,
  },
  {
    id: "light",
    name: "Light card",
    description: "No dark band. The columns sit in a soft lilac card inset from the page edges, with the indigo logo.",
    Component: FooterLight,
  },
  {
    id: "note-wordmark",
    name: "Note and wordmark",
    description:
      "Sign-off note and Wordmark together: the team's note on a paper card beside the columns, then “Skillie” set huge and cut off by the bottom edge.",
    Component: FooterNoteWordmark,
  },
] as const

export type FooterVersion = (typeof footerVersions)[number]["id"]

/** The landing-page footer. Pick a version from `footerVersions`. */
export function Footer({ version = "columns" }: { version?: FooterVersion }) {
  const { Component } = footerVersions.find((item) => item.id === version) ?? footerVersions[0]
  return <Component />
}
