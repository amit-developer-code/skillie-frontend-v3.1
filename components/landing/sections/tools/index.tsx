import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  CheckmarkBadge01Icon,
  Folder01Icon,
  SparklesIcon,
  Tick02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { BUILDER_HREF, tone, tools } from "./data"
import { evidenceKinds, EvidenceBadge, PassportCard, ResumeSheet, Screen, type EvidenceKind } from "./mocks"
import { ToolsShowcaseTabs } from "./showcase"
import { TemplateSwitcher } from "./switcher"
import { Status } from "./status"
import s from "./tools.module.css"

/** Every version takes an optional anchor as `id` (this section has none in the layout doc). */
type Props = { id?: string }

const [studio, ...soon] = tools

function Kicker() {
  return (
    <p className={s.kicker}>
      <b>06</b>
      <span>Career tools</span>
    </p>
  )
}

function Heading({ className }: { className?: string }) {
  return (
    <h2 className={cn(s.h2, className)}>
      Your work, <em>ready to show.</em>
    </h2>
  )
}

function Lead({ className }: { className?: string }) {
  return (
    <p className={cn(s.lead, className)}>
      Everything you show is built from what you&apos;ve actually done in Skillie: your projects,
      practice and tested skills. Suggestions improve your words. They never invent experience.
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
      <Lead className={s.headLead} />
    </div>
  )
}

function TryButton({ light = false }: { light?: boolean }) {
  return (
    <Link href={BUILDER_HREF} className={light ? s.btnLight : s.btnPrimary}>
      Try the resume builder
      <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
    </Link>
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

/* V1 · Studio: the original. A lilac Resume Studio card with a tilted resume, three coming-soon rows beside it */

export function ToolsStudio({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.studioGrid}>
          <article className={s.studio}>
            <div className={s.studioText}>
              <Status live />
              <h3>{studio.name}</h3>
              <p>{studio.body}</p>
              <TryButton />
            </div>
            <div className={s.studioArt} aria-hidden="true">
              <ResumeSheet className={s.studioSheet} />
            </div>
          </article>
          <ul className={s.toolList}>
            {soon.map((tool) => (
              <li key={tool.kind} className={s.toolRow} style={tone(tool.tone)}>
                <span className={s.icon}>
                  <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <div className={s.toolHead}>
                    <h3>{tool.name}</h3>
                    <Status live={false} />
                  </div>
                  <p>{tool.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* V2 · Showcase: interactive. Four tabs, each opening that tool's features and a sample screen */

export function ToolsShowcase({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ToolsShowcaseTabs />
      </div>
    </section>
  )
}

/* V3 · Spotlight: a dark indigo panel for Resume Studio, the "never invents" promise as a sample, three small cards below */

export function ToolsSpotlight({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <article className={s.spot}>
          <div className={s.spotText}>
            <Status live className={s.onDark} />
            <h3>{studio.name}</h3>
            <p>{studio.body}</p>
            <Features items={studio.features} />
            <TryButton light />
          </div>
          <div className={s.spotArt}>
            <Screen kind="resume" className={s.spotScreen} />
            <div className={s.rewrite}>
              <div className={s.rewriteTop}>
                <span>
                  <HugeiconsIcon icon={SparklesIcon} size={14} strokeWidth={2} />
                  Writing suggestions
                </span>
                <span className={s.sampleTag}>Sample · Coming soon</span>
              </div>
              <p className={s.rewriteBefore}>
                <small>Your words</small>
                made website for budget with react
              </p>
              <p className={s.rewriteAfter}>
                <small>Suggested</small>
                Built a budget-tracking website with React.
              </p>
              <p className={s.rewriteNote}>
                <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.4} />
                Same facts, clearer words. Nothing added.
              </p>
            </div>
          </div>
        </article>
        <ul className={s.soonCards}>
          {soon.map((tool) => (
            <li key={tool.kind} className={s.soonCard} style={tone(tool.tone)}>
              <div className={s.soonTop}>
                <span className={s.icon}>
                  <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
                </span>
                <Status live={false} />
              </div>
              <h3>{tool.name}</h3>
              <p>{tool.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* V4 · Bento: four pastel tiles of mixed sizes, each with a sample screen. Resume Studio gets the big one */

export function ToolsBento({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ul className={s.bento}>
          {tools.map((tool) => (
            <li key={tool.kind} className={cn(s.tile, s[`tile_${tool.kind}`])} style={tone(tool.tone)}>
              <div className={s.tileText}>
                <div className={s.tileTop}>
                  <span className={s.icon}>
                    <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
                  </span>
                  <Status live={tool.live} />
                </div>
                <h3>{tool.name}</h3>
                <p>{tool.body}</p>
                {tool.live && <TryButton />}
              </div>
              <Screen kind={tool.kind} className={s.tileScreen} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* V5 · Flow: what you've done in Skillie on the left, flowing into the four tools on the right */

const sources = [
  { name: "Your profile", note: "Experience, education and skills, entered once", live: true, icon: UserIcon },
  { name: "Your projects", note: "Briefs you've built, with links and reviews", live: false, icon: Folder01Icon },
  { name: "Your tested skills", note: "Results from skill tests and mock tests", live: false, icon: CheckmarkBadge01Icon },
] as const

export function ToolsFlow({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.flow}>
          <div className={s.flowSource}>
            <p className={s.flowLabel}>What you&apos;ve done in Skillie</p>
            <ul>
              {sources.map((source) => (
                <li key={source.name}>
                  <span className={s.flowIcon}>
                    <HugeiconsIcon icon={source.icon} size={18} strokeWidth={1.8} />
                  </span>
                  <div>
                    <b>{source.name}</b>
                    <small>{source.note}</small>
                  </div>
                  <Status live={source.live} className={s.flowStatus} />
                </li>
              ))}
            </ul>
            <p className={s.flowPromise}>
              <HugeiconsIcon icon={SparklesIcon} size={14} strokeWidth={2} />
              Suggestions improve your words. They never invent experience.
            </p>
          </div>

          <div className={s.flowArrow} aria-hidden="true">
            <span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={2} className={s.flowArrowRight} />
              <HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={2} className={s.flowArrowDown} />
            </span>
          </div>

          <div className={s.flowTools}>
            <p className={s.flowLabel}>What you show</p>
            <ol>
              {tools.map((tool) => (
                <li key={tool.kind} className={cn(s.flowTool, tool.live && s.flowToolLive)} style={tone(tool.tone)}>
                  <span className={s.icon}>
                    <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className={s.toolHead}>
                      <h3>{tool.name}</h3>
                      <Status live={tool.live} />
                    </div>
                    <p>{tool.body}</p>
                    {tool.live && <TryButton />}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/* V6 · Annotated: one large sample resume with notes pinned around it, then the coming-soon tools in a strip */

const notes = [
  { text: "Start from your profile, a blank page or a file", pos: "nTopLeft" },
  { text: "A live preview as you type", pos: "nTopRight" },
  { text: "Two templates, sized for A4", pos: "nBottomLeft" },
  { text: "Download a PDF, ready to send", pos: "nBottomRight" },
] as const

function SoonStrip() {
  return (
    <ul className={s.strip}>
      {soon.map((tool) => (
        <li key={tool.kind} style={tone(tool.tone)}>
          <span className={s.stripIcon}>
            <HugeiconsIcon icon={tool.icon} size={16} strokeWidth={1.8} />
          </span>
          <b>{tool.name}</b>
          <Status live={false} />
        </li>
      ))}
    </ul>
  )
}

export function ToolsAnnotated({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.anno}>
          <div className={s.annoTitle}>
            <Status live />
            <h3>{studio.name}</h3>
          </div>
          <div className={s.annoStage}>
            <div className={s.annoPaper} aria-hidden="true">
              <span className={cn(s.sampleTag, s.annoSample)}>Sample</span>
              <ResumeSheet className={s.annoSheet} />
            </div>
            <ul className={s.annoNotes}>
              {notes.map((note, index) => (
                <li key={note.text} className={s[note.pos]}>
                  <span>{index + 1}</span>
                  {note.text}
                </li>
              ))}
            </ul>
          </div>
          <TryButton />
        </div>
        <SoonStrip />
      </div>
    </section>
  )
}

/* V7 · Switcher: interactive. Flip the sample resume between the builder's two templates */

export function ToolsSwitcher({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <article className={s.switch}>
          <div className={s.switchText}>
            <Status live />
            <h3>{studio.name}</h3>
            <p>{studio.body}</p>
            <Features items={studio.features} />
            <TryButton />
          </div>
          <TemplateSwitcher />
        </article>
        <SoonStrip />
      </div>
    </section>
  )
}

/* V8 · Stack: the four tools as a list beside a fanned stack of their sample screens, Resume Studio on top */

export function ToolsStack({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.stackWrap}>
          <ol className={s.stackList}>
            {tools.map((tool, index) => (
              <li key={tool.kind} className={cn(tool.live && s.stackLive)} style={tone(tool.tone)}>
                <span className={s.stackNum}>0{index + 1}</span>
                <div>
                  <div className={s.toolHead}>
                    <h3>{tool.name}</h3>
                    <Status live={tool.live} />
                  </div>
                  <p>{tool.body}</p>
                  {tool.live && <TryButton />}
                </div>
              </li>
            ))}
          </ol>
          <div className={s.stack} aria-hidden="true">
            {[...tools].reverse().map((tool) => (
              <div key={tool.kind} className={cn(s.stackCard, s[`stack_${tool.kind}`])}>
                <Screen kind={tool.kind} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* V9 · Now and next: a rail with one filled stop (Resume Studio) and three open ones still to come */

export function ToolsRail({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ol className={s.rail}>
          {tools.map((tool) => (
            <li key={tool.kind} className={cn(s.railStop, tool.live && s.railLive)} style={tone(tool.tone)}>
              <span className={s.railLabel}>{tool.live ? "Now" : "Next"}</span>
              <span className={s.railDot} aria-hidden="true">
                {tool.live && <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.6} />}
              </span>
              <div className={s.railCard}>
                <span className={s.icon}>
                  <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
                </span>
                <Status live={tool.live} />
                <h3>{tool.name}</h3>
                <p>{tool.body}</p>
                {tool.live ? <TryButton /> : <Features items={tool.features} />}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* V10 · Promise: the "never invents experience" rule up front, shown with three before/after samples */

const rewrites = [
  { before: "made website for budget with react", after: "Built a budget-tracking website with React." },
  { before: "did internship, worked on web stuff and fixed bugs", after: "Worked on websites and fixed bugs during an internship." },
  { before: "i lead team of 4 people for college fest website", after: "Led a team of four to build the college fest website." },
] as const

export function ToolsPromise({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.promise}>
          <div className={s.promiseTop}>
            <p className={s.promiseRule}>
              <HugeiconsIcon icon={SparklesIcon} size={18} strokeWidth={2} />
              Same facts, clearer words. Nothing added.
            </p>
            <span className={s.sampleTag}>Sample · Writing suggestions are coming soon</span>
          </div>
          <ul className={s.promiseList}>
            {rewrites.map((item) => (
              <li key={item.before}>
                <p className={s.rewriteBefore}>
                  <small>Your words</small>
                  {item.before}
                </p>
                <span className={s.promiseArrow} aria-hidden="true">
                  <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} />
                </span>
                <p className={s.rewriteAfter}>
                  <small>Suggested</small>
                  {item.after}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.promiseBar}>
          <div className={s.promiseStudio}>
            <span className={s.icon} style={tone(studio.tone)}>
              <HugeiconsIcon icon={studio.icon} size={20} strokeWidth={1.8} />
            </span>
            <div>
              <div className={s.toolHead}>
                <h3>{studio.name}</h3>
                <Status live />
              </div>
              <p>{studio.body}</p>
            </div>
            <TryButton />
          </div>
          <SoonStrip />
        </div>
      </div>
    </section>
  )
}

/* Small text link to the builder: used where Resume Studio is one tool among four, not the hero */
function BuilderLink() {
  return (
    <Link href={BUILDER_HREF} className={s.textLink}>
      Try the resume builder
      <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
    </Link>
  )
}

const passport = tools.find((tool) => tool.kind === "passport")!
const others = tools.filter((tool) => tool.kind !== "passport")

/* V11 · Passport: the Skill Passport leads, with every skill labelled by its evidence. The other three tools are built from the same evidence */

export function ToolsPassport({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <article className={s.ppWrap} style={tone(passport.tone)}>
          <div className={s.ppText}>
            <Status live={false} />
            <h3>Skills you can prove, in one place</h3>
            <p>
              Your Skill Passport lists every skill your target role needs, each labelled by how you
              showed it. Self-declared skills stay apart from tested ones.
            </p>
            <ul className={s.legend}>
              {(Object.keys(evidenceKinds) as EvidenceKind[]).map((kind) => (
                <li key={kind}>
                  <EvidenceBadge kind={kind} />
                  <small>{evidenceKinds[kind].note}</small>
                </li>
              ))}
            </ul>
          </div>
          <PassportCard className={s.ppCard} />
        </article>

        <div className={s.alsoWrap}>
          <p className={s.alsoLabel}>Built from the same evidence</p>
          <ul className={s.also}>
            {others.map((tool) => (
              <li key={tool.kind} style={tone(tool.tone)}>
                <span className={s.icon}>
                  <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <div className={s.toolHead}>
                    <h3>{tool.name}</h3>
                    <Status live={tool.live} />
                  </div>
                  <p>{tool.body}</p>
                  {tool.live && <BuilderLink />}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* V12 · Hub: your evidence in the middle, the four tools around it, all the same size */

const evidenceSources = ["Profile", "Practice", "Projects", "Tests"] as const

export function ToolsHub({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.hub}>
          <div className={s.hubCore}>
            <p className={s.flowLabel}>Your evidence</p>
            <b>Everything you&apos;ve learned, practised and passed</b>
            <ul>
              {evidenceSources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
            <small>
              <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={2} />
              Suggestions improve your words. They never invent experience.
            </small>
          </div>
          {tools.map((tool) => (
            <article key={tool.kind} className={cn(s.hubTool, s[`hub_${tool.kind}`])} style={tone(tool.tone)}>
              <div className={s.tileTop}>
                <span className={s.icon}>
                  <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
                </span>
                <Status live={tool.live} />
              </div>
              <h3>{tool.name}</h3>
              <p>{tool.body}</p>
              {tool.live && <BuilderLink />}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* V13 · Four ways: one person's evidence shown four ways, each for a different reader. Equal columns */

const readers: Record<(typeof tools)[number]["kind"], string> = {
  passport: "For anyone checking what you can do",
  portfolio: "For a reviewer who wants to see the work",
  resume: "For a job application",
  tracker: "For you, to keep every application on track",
}

const fourOrder = ["passport", "portfolio", "resume", "tracker"] as const

export function ToolsFourWays({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <p className={s.fourIntro}>
          <span className={s.sampleTag}>Sample</span>
          One learner&apos;s evidence, shown four ways.
        </p>
        <ul className={s.four}>
          {fourOrder.map((kind) => {
            const tool = tools.find((item) => item.kind === kind)!
            return (
              <li key={kind} className={s.fourCol} style={tone(tool.tone)}>
                <div className={s.fourArt}>
                  <Screen kind={kind} className={s.fourScreen} />
                </div>
                <div className={s.fourText}>
                  <span className={s.fourReader}>{readers[kind]}</span>
                  <div className={s.toolHead}>
                    <h3>{tool.name}</h3>
                  </div>
                  <Status live={tool.live} />
                  <p>{tool.body}</p>
                  {tool.live && <BuilderLink />}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export const toolsVersions = [
  {
    id: "studio",
    name: "Studio",
    description:
      "The original. A lilac Resume Studio card with a tilted sample resume and the try button, and three “Coming soon” rows beside it.",
    Component: ToolsStudio,
  },
  {
    id: "showcase",
    name: "Showcase",
    description:
      "Interactive. Four tabs along the top; each opens that tool's features and a sample screen: a resume, a portfolio, a Skill Passport, an application board.",
    Component: ToolsShowcase,
  },
  {
    id: "spotlight",
    name: "Spotlight",
    description:
      "A dark indigo panel for Resume Studio with its features, a sample resume and a before/after writing suggestion. Three small coming-soon cards below.",
    Component: ToolsSpotlight,
  },
  {
    id: "bento",
    name: "Bento",
    description:
      "Four pastel tiles of mixed sizes, each with a sample screen. Resume Studio takes the large tile with the try button.",
    Component: ToolsBento,
  },
  {
    id: "flow",
    name: "Flow",
    description:
      "What you've done in Skillie (profile, projects, tested skills) on the left, flowing into the four tools on the right. Each source and tool shows its status.",
    Component: ToolsFlow,
  },
  {
    id: "annotated",
    name: "Annotated",
    description:
      "One large sample resume with four numbered notes pinned around it (where you start, live preview, templates, PDF). The three coming-soon tools sit in a strip below.",
    Component: ToolsAnnotated,
  },
  {
    id: "switcher",
    name: "Switcher",
    description:
      "Interactive. Resume Studio's features beside a sample resume you can flip between the builder's two real templates, Sidebar and Timeline.",
    Component: ToolsSwitcher,
  },
  {
    id: "stack",
    name: "Stack",
    description:
      "The four tools as a numbered list beside a fanned stack of their sample screens, with Resume Studio on top and the coming-soon ones behind.",
    Component: ToolsStack,
  },
  {
    id: "rail",
    name: "Now and next",
    description:
      "A rail with four stops: a filled “Now” stop for Resume Studio and three open “Next” stops for the coming-soon tools, each with its card.",
    Component: ToolsRail,
  },
  {
    id: "promise",
    name: "Promise",
    description:
      "Leads with the rule “Same facts, clearer words. Nothing added.”, shown as three before/after writing samples. Resume Studio and the coming-soon tools below.",
    Component: ToolsPromise,
  },
  {
    id: "passport",
    name: "Passport",
    description:
      "Leads with the evidence, not the builder: a large sample Skill Passport with the four evidence labels explained. Resume Studio, Portfolio and the tracker sit below as tools built from the same evidence.",
    Component: ToolsPassport,
  },
  {
    id: "hub",
    name: "Hub",
    description:
      "Your evidence (profile, practice, projects, tests) in a dark core in the middle, with the four tools around it at equal size. The builder is a small link on its card.",
    Component: ToolsHub,
  },
  {
    id: "four-ways",
    name: "Four ways",
    description:
      "One learner's evidence shown four ways, each for a different reader: Skill Passport, Portfolio, Resume, Application tracker. Four equal columns with sample screens.",
    Component: ToolsFourWays,
  },
] as const

export type ToolsVersion = (typeof toolsVersions)[number]["id"]

/** The landing-page career tools section. Pick a version from `toolsVersions`. */
export function ToolsSection({ version = "studio" }: { version?: ToolsVersion }) {
  const { Component } = toolsVersions.find((item) => item.id === version) ?? toolsVersions[0]
  return <Component id="tools" />
}
