import type { CSSProperties } from "react"
import Link from "next/link"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  CheckmarkBadge01Icon,
  Clock01Icon,
  FireIcon,
  Search01Icon,
  SourceCodeIcon,
  SparklesIcon,
  SquareLock02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { productLinks } from "../navigation/links"
import s from "./hero.module.css"
import { RoleSwitch } from "./role-switch"

type Tone = "lilac" | "mint" | "peach" | "sky" | "butter" | "rose"

/** Pastel colours for a tile: `--tile` (fill) and `--tile-ink` (icon and text). */
function tone(name: Tone) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}

function Icon({ icon, size = 20 }: { icon: IconSvgElement; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} />
}

/* Shared copy (docs/landing-page-layout.md, section 01) */

function Announce() {
  return (
    <p className={s.announce}>
      <b>New</b> Career roadmaps are coming to Skillie
    </p>
  )
}

function Title({ className }: { className?: string }) {
  return (
    <h1 className={cn(s.title, className)}>
      Learn the right skills.
      <em>Prove you&apos;re ready.</em>
    </h1>
  )
}

function Lead() {
  return (
    <p className={s.lead}>
      Pick the job you want. Skillie shows the skills you&apos;re missing, gives you a roadmap
      with the right resources in the right order, and helps you turn what you learn into evidence
      employers can see.
    </p>
  )
}

/** Role search. Sends the role to sign-up until the career explorer exists. */
function RoleSearch({ button = "Find my roadmap" }: { button?: string }) {
  return (
    <form className={s.search} action="/signup" method="get" role="search">
      <Icon icon={Search01Icon} />
      <label>
        <span className="sr-only">Which job do you want?</span>
        <input name="role" type="text" placeholder="Which job do you want?" autoComplete="off" />
      </label>
      <button type="submit" className={s.btnPrimary}>
        {button}
      </button>
    </form>
  )
}

function TryRoles() {
  return (
    <p className={s.tryRoles}>
      Try:
      <Link href="/signup?role=Frontend+developer">Frontend developer</Link>
      <Link href="/signup?role=Data+analyst">Data analyst</Link>
      <Link href="/signup?role=UI%2FUX+designer">UI/UX designer</Link>
    </p>
  )
}

function Note() {
  return <p className={s.note}>Free to start · Your progress stays yours</p>
}

function FloatCard({
  className,
  icon,
  tile,
  title,
  body,
}: {
  className: string
  icon: IconSvgElement
  tile: Tone
  title: string
  body: string
}) {
  return (
    <div className={cn(s.floatCard, className)} aria-hidden="true">
      <span className={s.floatIcon} style={tone(tile)}>
        <Icon icon={icon} />
      </span>
      <div>
        <b>{title}</b>
        <small>{body}</small>
      </div>
    </div>
  )
}

/* V1 · Roadmap card: the original hero */

export function HeroRoadmap() {
  return (
    <section className={cn(s.hero, s.roadmap)}>
      <div className={cn(s.container, s.split)}>
        <div>
          <Announce />
          <Title />
          <Lead />
          <RoleSearch />
          <TryRoles />
          <Note />
        </div>

        <div className={s.art}>
          <div className={s.orbBig} aria-hidden="true" />
          <div className={s.orbSmall} aria-hidden="true" />
          <div className={s.card}>
            <div className={s.cardHead}>
              <div>
                <p className={s.eyebrow}>Target role</p>
                <p className={s.cardTitle}>Frontend developer</p>
              </div>
              <span className={s.sampleTag}>Sample roadmap</span>
            </div>
            <div className={s.progressRow}>
              <span>Roadmap progress</span>
              <span>Stage 2 of 5</span>
            </div>
            <div className={s.track} aria-hidden="true">
              <span style={{ width: "32%" }} />
            </div>
            <ol className={s.stages}>
              <li className={cn(s.stage, s.stageDone)}>
                <span className={s.stageDot}>
                  <Icon icon={Tick02Icon} size={14} />
                </span>
                <span>HTML &amp; CSS foundations</span>
                <span className={s.stageState}>Done</span>
              </li>
              <li className={cn(s.stage, s.stageActive)}>
                <span className={s.stageDot}>2</span>
                <span>JavaScript core</span>
                <span className={s.stageState}>In progress</span>
              </li>
              <li className={s.stage}>
                <span className={s.stageDot}>3</span>
                <span>React and components</span>
                <span className={s.stageState}>Next</span>
              </li>
              <li className={s.stage}>
                <span className={s.stageDot}>
                  <Icon icon={SquareLock02Icon} size={14} />
                </span>
                <span>Portfolio project</span>
                <span className={s.stageState}>Locked</span>
              </li>
            </ol>
            <div className={s.nextAction}>
              <Icon icon={SparklesIcon} />
              <div>
                <small>Next best action</small>
                <b>Practice set: array methods · about 25 min</b>
              </div>
            </div>
          </div>
          <FloatCard
            className={s.floatTop}
            icon={CheckmarkBadge01Icon}
            tile="mint"
            title="React · Assessed"
            body="Evidence added to your profile"
          />
          <FloatCard
            className={s.floatBottom}
            icon={FireIcon}
            tile="butter"
            title="Roadmap task done"
            body="XP earned for real progress"
          />
        </div>
      </div>
    </section>
  )
}

/* V2 · Centered search with the six pillars as a journey */

export function HeroCentered() {
  return (
    <section className={cn(s.hero, s.centered)}>
      <div className={s.container}>
        <div className={s.centerInner}>
          <Announce />
          <Title />
          <Lead />
          <RoleSearch />
          <TryRoles />
        </div>

        <ol className={s.journey} aria-label="Everything Skillie covers">
          {productLinks.map((item, index) => (
            <li key={item.label}>
              <Link href={item.href} className={s.journeyStep} style={tone(item.tone)}>
                <span className={s.journeyTop}>
                  <span className={s.journeyIcon}>
                    <Icon icon={item.icon} />
                  </span>
                  <span className={s.mono}>{String(index + 1).padStart(2, "0")}</span>
                </span>
                <b>{item.label}</b>
                <small>{item.body}</small>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V3 · Role switcher: a sample skill gap per role */

export function HeroRoleSwitch() {
  return (
    <section className={cn(s.hero, s.switch)}>
      <div className={cn(s.container, s.split)}>
        <div>
          <Announce />
          <Title />
          <Lead />
          <RoleSearch />
          <Note />
        </div>
        <RoleSwitch />
      </div>
    </section>
  )
}

/* V4 · Editorial: oversized type and ruled rows, to pair with the Index menu */

const fiveSteps = [
  { title: "Choose a role", body: "Pick the job you want to land." },
  { title: "See the gap", body: "The skills it needs that you don't have yet." },
  { title: "Follow the plan", body: "An ordered roadmap with the right resources." },
  { title: "Prove it", body: "Practice, projects and tests that count." },
  { title: "Get ready", body: "Resume, portfolio and interview prep." },
]

export function HeroEditorial() {
  return (
    <section className={cn(s.hero, s.editorial)}>
      <div className={s.container}>
        <div className={s.edTop}>
          <Announce />
          <span className={s.mono}>Free to start · Your progress stays yours</span>
        </div>

        <Title className={s.bigTitle} />

        <div className={s.edRow}>
          <Lead />
          <div>
            <RoleSearch />
            <TryRoles />
          </div>
        </div>

        <ol className={s.edSteps}>
          {fiveSteps.map((step, index) => (
            <li key={step.title}>
              <span className={s.mono}>{String(index + 1).padStart(2, "0")}</span>
              <h2>{step.title}</h2>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V5 · Skill Passport on an indigo panel */

const evidence: { skill: string; proof: string; icon: IconSvgElement; tile: Tone }[] = [
  { skill: "SQL", proof: "Assessed", icon: CheckmarkBadge01Icon, tile: "mint" },
  { skill: "Excel", proof: "Assessed", icon: CheckmarkBadge01Icon, tile: "mint" },
  { skill: "Python for data", proof: "Project", icon: SourceCodeIcon, tile: "sky" },
  { skill: "Statistics", proof: "Learning", icon: Clock01Icon, tile: "butter" },
]

export function HeroPassport() {
  return (
    <section className={cn(s.hero, s.passport)}>
      <div className={cn(s.panel, s.onDark)}>
        <div className={cn(s.container, s.split)}>
          <div>
            <Announce />
            <Title />
            <Lead />
            <RoleSearch />
            <TryRoles />
          </div>

          <div className={s.passArt}>
            <div className={s.passCard}>
              <div className={s.cardHead}>
                <div className={s.person}>
                  <span className={s.avatar} aria-hidden="true">
                    AK
                  </span>
                  <div>
                    <p className={s.eyebrow}>Skill Passport</p>
                    <p className={s.cardTitle}>Ananya K.</p>
                    <small>Target role · Data analyst</small>
                  </div>
                </div>
                <span className={s.sampleTag}>Sample</span>
              </div>

              <p className={s.label}>Skills with proof</p>
              <ul className={s.evidence}>
                {evidence.map((item) => (
                  <li key={item.skill}>
                    {item.skill}
                    <span className={s.badge} style={tone(item.tile)}>
                      <span className={s.statusIcon} style={{ background: "#fff" }}>
                        <HugeiconsIcon icon={item.icon} size={13} strokeWidth={2} />
                      </span>
                      {item.proof}
                    </span>
                  </li>
                ))}
              </ul>

              <p className={s.label}>Ready to apply</p>
              <ul className={s.checklist}>
                <li>
                  <span>
                    <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} />
                  </span>
                  Resume built from your evidence
                </li>
                <li>
                  <span>
                    <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} />
                  </span>
                  Portfolio with two projects
                </li>
                <li className={s.todo}>
                  <span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2.2} />
                  </span>
                  Next: a mock interview
                </li>
              </ul>
            </div>
            <FloatCard
              className={s.passFloat}
              icon={CheckmarkBadge01Icon}
              tile="mint"
              title="SQL · Assessed"
              body="Proof added to your passport"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* Registry and picker */

export const heroVersions = [
  {
    id: "roadmap",
    name: "Roadmap card",
    description:
      "The original. Headline, role search and try-chips on the left; a sample roadmap card with floating progress cards on the right.",
    Component: HeroRoadmap,
  },
  {
    id: "centered",
    name: "Centered search",
    description:
      "Everything centred around one large role search, with the six pillars below as a numbered journey from Discover to Grow.",
    Component: HeroCentered,
  },
  {
    id: "role-switch",
    name: "Role switcher",
    description:
      "Interactive. Switch between three sample roles to see each one's skill gap and the first steps of its roadmap.",
    Component: HeroRoleSwitch,
  },
  {
    id: "editorial",
    name: "Editorial",
    description:
      "Oversized serif headline across the page, ruled rows and five numbered steps. Pairs with the Index menu.",
    Component: HeroEditorial,
  },
  {
    id: "passport",
    name: "Skill Passport",
    description:
      "A rounded indigo panel with a sample Skill Passport: skills with proof and a ready-to-apply checklist.",
    Component: HeroPassport,
  },
] as const

export type HeroVersion = (typeof heroVersions)[number]["id"]

/** The landing-page hero. Pick a version from `heroVersions`. */
export function Hero({ version = "roadmap" }: { version?: HeroVersion }) {
  const { Component } = heroVersions.find((item) => item.id === version) ?? heroVersions[0]
  return <Component />
}
