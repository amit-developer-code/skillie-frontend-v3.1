import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { ArrowRight02Icon, Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import {
  claims,
  dimensions,
  levelOf,
  levels,
  matrix,
  mySkills,
  sources,
  strengths,
  tone,
  trails,
  withEvidence,
  type Badge,
  type Strength,
} from "./data"
import s from "./evidence.module.css"
import { EvidenceToggle } from "./toggle"

/** Every version takes an optional anchor as `id` (this section has none in the layout doc). */
type Props = { id?: string }

const badgeClass: Record<Badge, string> = {
  good: s.badgeGood,
  info: s.badgeInfo,
  warn: s.badgeWarn,
  brand: s.badgeBrand,
}

function Kicker() {
  return (
    <p className={s.kicker}>
      <b>04</b>
      <span>Evidence and readiness</span>
    </p>
  )
}

function Heading() {
  return (
    <h2 className={s.h2}>
      Evidence <em>over claims.</em>
    </h2>
  )
}

function Lead({ className }: { className?: string }) {
  return (
    <p className={cn(s.lead, className)}>
      Skillie tells apart what you say you know from what you&apos;ve shown. Your readiness view
      lists the evidence you have and what&apos;s missing, never a guess at your chance of being
      hired.
    </p>
  )
}

/** Skills, evidence and readiness aren't built yet: every version says so. */
function Soon({ className }: { className?: string }) {
  return (
    <span className={cn(s.soon, className)}>
      <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
      The readiness view is coming soon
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
        <Soon />
      </div>
    </div>
  )
}

function Pill({ badge, icon, children }: { badge: Badge; icon?: IconSvgElement; children: string }) {
  return (
    <span className={badgeClass[badge]}>
      {icon && <HugeiconsIcon icon={icon} size={14} strokeWidth={2} />}
      {children}
    </span>
  )
}

function SampleHead({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return (
    <div className={s.cardHead}>
      <div>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <h3 className={s.panelTitle}>{title}</h3>
      </div>
      <span className={s.sampleTag}>Sample</span>
    </div>
  )
}

/** Three segments: Missing fills none, Some fills two, Strong fills all three. */
function Meter({ strength }: { strength: Strength }) {
  const { filled, badge } = strengths[strength]
  return (
    <span className={cn(s.meter, s[`meter_${badge}`])} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <i key={i} className={i < filled ? s.on : undefined} />
      ))}
    </span>
  )
}

/** "4 of 6 areas with evidence" ring. */
function Ring() {
  const circumference = 2 * Math.PI * 64
  const share = withEvidence / dimensions.length
  return (
    <div className={s.ring}>
      <svg viewBox="0 0 150 150" aria-hidden="true">
        <circle cx="75" cy="75" r="64" fill="none" className={s.ringTrack} strokeWidth="14" />
        <circle
          cx="75"
          cy="75"
          r="64"
          fill="none"
          className={s.ringValue}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${circumference * share} ${circumference}`}
        />
      </svg>
      <p className={s.ringLabel}>
        <b>
          {withEvidence} of {dimensions.length}
        </b>
        areas with evidence
      </p>
    </div>
  )
}

function SkillsList() {
  return (
    <ul className={s.skills}>
      {mySkills.map((skill) => {
        const level = levelOf(skill.level)
        return (
          <li key={skill.name} className={s.skillRow}>
            {skill.name}
            <Pill badge={level.badge} icon={level.icon}>
              {level.label}
            </Pill>
          </li>
        )
      })}
    </ul>
  )
}

/* V1 · Panels: the original. A "My skills" card and a readiness card side by side */

export function EvidencePanels({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.panels}>
          <div className={s.panel}>
            <SampleHead title="My skills" />
            <SkillsList />
          </div>

          <div className={s.panel}>
            <SampleHead title="Readiness for frontend developer" />
            <div className={s.readiness}>
              <Ring />
              <ul className={s.dimensions}>
                {dimensions.map((item) => (
                  <li key={item.name}>
                    {item.name}
                    <Pill badge={strengths[item.strength].badge}>{strengths[item.strength].label}</Pill>
                  </li>
                ))}
              </ul>
            </div>
            <p className={s.panelNote}>Select any area to see what counts and why it changed.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* V2 · Scale: the four evidence badges from weakest to strongest, with what counts for each */

export function EvidenceScale({ id }: Props) {
  const weakToStrong = [...levels].reverse()
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.scaleAxis} aria-hidden="true">
          <span>Weaker</span>
          <i />
          <span>Stronger</span>
        </div>
        <ol className={s.scale}>
          {weakToStrong.map((level, index) => (
            <li key={level.key} className={s.scaleStep}>
              <span className={s.scaleBars} aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <i key={i} className={i < index ? s.on : undefined} />
                ))}
              </span>
              <Pill badge={level.badge} icon={level.icon}>
                {level.label}
              </Pill>
              <p className={s.scaleWhat}>{level.what}</p>
              <div className={s.scaleExamples}>
                <span className={s.sampleTag}>Sample</span>
                {level.examples.map((example) => (
                  <span key={example} className={s.skillChip}>
                    {example}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <p className={s.scaleNote}>
          Only <b>Assessed</b> and <b>Shown in a project</b> count as evidence. Self-declared skills
          stay on your profile, clearly labelled.
        </p>
      </div>
    </section>
  )
}

/* V3 · Claims: resume lines on the left, what backs each one up on the right */

export function EvidenceClaims({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.claimsCard}>
          <div className={s.claimsTop}>
            <span className={s.claimsCol}>On your resume</span>
            <span className={s.claimsCol}>What backs it up</span>
            <span className={s.sampleTag}>Sample</span>
          </div>
          <ul className={s.claims}>
            {claims.map((item) => {
              const level = levelOf(item.level)
              const backed = item.level === "assessed" || item.level === "project"
              return (
                <li key={item.claim} className={cn(s.claim, !backed && s.claimWeak)}>
                  <p className={s.claimText}>“{item.claim}”</p>
                  <span className={s.claimArrow} aria-hidden="true">
                    <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} />
                  </span>
                  <div className={s.claimProof}>
                    <Pill badge={level.badge} icon={level.icon}>
                      {level.label}
                    </Pill>
                    <small>
                      {item.proof ??
                        (item.level === "self"
                          ? "Your word for now. A test or project would back it."
                          : "Nothing shows it yet. Skillie flags it before an employer does.")}
                    </small>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* V4 · Passport: an indigo panel with a sample Skill Passport card */

export function EvidencePassport({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.passportPanel}>
          <div className={s.passportText}>
            <Kicker />
            <Heading />
            <Lead className={s.leadLeft} />
            <Soon className={s.soonDark} />
            <ul className={s.promises}>
              <li>Every badge links to the test or project behind it.</li>
              <li>Gaps are shown as plainly as strengths.</li>
              <li>No hiring-chance score. Not now, not ever.</li>
            </ul>
          </div>

          <div className={s.passport}>
            <SampleHead eyebrow="Skill Passport" title="Frontend developer" />
            <div className={s.passportTop}>
              <Ring />
              <ul className={s.passportSkills}>
                {mySkills.map((skill) => {
                  const level = levelOf(skill.level)
                  return (
                    <li key={skill.name}>
                      <b>{skill.name}</b>
                      <Pill badge={level.badge} icon={level.icon}>
                        {level.label}
                      </Pill>
                    </li>
                  )
                })}
              </ul>
            </div>
            <ul className={s.meters}>
              {dimensions.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <Meter strength={item.strength} />
                  <small className={s[`text_${strengths[item.strength].badge}`]}>
                    {strengths[item.strength].short}
                  </small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* V5 · Map: six readiness tiles, each with what counts and the next thing to do */

const tileTone = { strong: "mint", some: "lilac", missing: "butter" } as const

export function EvidenceMap({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.mapBar}>
          <p>
            <span className={s.sampleTag}>Sample</span>
            Readiness for frontend developer:{" "}
            <b>
              {withEvidence} of {dimensions.length} areas with evidence
            </b>
          </p>
          <ul className={s.legend}>
            {(Object.keys(strengths) as Strength[]).map((key) => (
              <li key={key}>
                <Meter strength={key} />
                {strengths[key].label}
              </li>
            ))}
          </ul>
        </div>
        <ul className={s.map}>
          {dimensions.map((item) => (
            <li key={item.name} className={s.tile} style={tone(tileTone[item.strength])}>
              <div className={s.tileTop}>
                <span className={s.tileIcon}>
                  <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.8} />
                </span>
                <Pill badge={strengths[item.strength].badge}>{strengths[item.strength].label}</Pill>
              </div>
              <h3>{item.name}</h3>
              <Meter strength={item.strength} />
              <p className={s.tileCounts}>
                <span>What counts</span>
                {item.counts}
              </p>
              {item.next && (
                <p className={s.tileNext}>
                  <HugeiconsIcon icon={ArrowRight02Icon} size={14} strokeWidth={2} />
                  Next: {item.next}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* V6 · Switch: the same skills as a resume shows them, then as Skillie shows them */

export function EvidenceSwitch({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={cn(s.container, s.split)}>
        <div>
          <Kicker />
          <Heading />
          <Lead className={s.leadLeft} />
          <Soon />
        </div>
        <EvidenceToggle />
      </div>
    </section>
  )
}

/* V7 · Trail: how evidence for a skill builds up, from “I know it” to “I've shown it” */

export function EvidenceTrail({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <ul className={s.trails}>
          {trails.map((trail) => {
            const current = levelOf(trail.steps[trail.steps.length - 1].level)
            return (
              <li key={trail.skill} className={s.trailCard}>
                <div className={s.cardHead}>
                  <h3 className={s.trailSkill}>{trail.skill}</h3>
                  <span className={s.sampleTag}>Sample</span>
                </div>
                <ol className={s.trail}>
                  {trail.steps.map((step) => {
                    const level = levelOf(step.level)
                    return (
                      <li key={step.level} className={s[`trail_${level.badge}`]}>
                        <span className={s.trailDot} aria-hidden="true">
                          <HugeiconsIcon icon={level.icon} size={14} strokeWidth={2} />
                        </span>
                        <b>{level.label}</b>
                        <small>{step.detail}</small>
                      </li>
                    )
                  })}
                </ol>
                <div className={s.trailFoot}>
                  <span className={s.trailNow}>Now</span>
                  <Pill badge={current.badge} icon={current.icon}>
                    {current.label}
                  </Pill>
                </div>
                {trail.next && (
                  <p className={s.tileNext}>
                    <HugeiconsIcon icon={ArrowRight02Icon} size={14} strokeWidth={2} />
                    Next: {trail.next}
                  </p>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* V8 · Proven and missing: the readiness view split in two, with the next step for every gap */

export function EvidenceGaps({ id }: Props) {
  const proven = dimensions.filter((item) => item.strength !== "missing")
  const todo = dimensions.filter((item) => item.next)
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.gaps}>
          <div className={s.gapsSummary}>
            <Ring />
            <p>
              <span className={s.sampleTag}>Sample</span> Readiness for <b>frontend developer</b>,
              shown as evidence and gaps, never as a percentage chance.
            </p>
          </div>
          <div className={cn(s.gapCol, s.gapProven)}>
            <h3>What you&apos;ve proven</h3>
            <ul>
              {proven.map((item) => (
                <li key={item.name}>
                  <span className={s.gapIcon}>
                    <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.4} />
                  </span>
                  <span>
                    <b>{item.name}</b>
                    <small>{item.counts}</small>
                  </span>
                  <Pill badge={strengths[item.strength].badge}>{strengths[item.strength].short}</Pill>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(s.gapCol, s.gapTodo)}>
            <h3>What&apos;s still missing</h3>
            <ul>
              {todo.map((item) => (
                <li key={item.name}>
                  <span className={s.gapIcon}>
                    <HugeiconsIcon icon={ArrowRight02Icon} size={14} strokeWidth={2.2} />
                  </span>
                  <span>
                    <b>{item.name}</b>
                    <small>Next: {item.next}</small>
                  </span>
                  <Pill badge={strengths[item.strength].badge}>{strengths[item.strength].short}</Pill>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* V9 · Matrix: a real table of skills against the kinds of evidence behind them */

export function EvidenceMatrix({ id }: Props) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        <div className={s.matrixCard}>
          <table className={s.matrix}>
            <caption>
              <span className={s.sampleTag}>Sample</span>
              What backs each skill for a frontend developer. A line on your resume alone is a claim,
              not proof.
            </caption>
            <thead>
              <tr>
                <th scope="col">Skill</th>
                {sources.map((source) => (
                  <th key={source} scope="col">
                    {source}
                  </th>
                ))}
                <th scope="col">Badge</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((row) => {
                const level = levelOf(row.level)
                return (
                  <tr key={row.skill}>
                    <th scope="row">{row.skill}</th>
                    {row.has.map((has, i) => (
                      <td key={sources[i]} data-label={sources[i]}>
                        {has ? (
                          <span className={s.cellYes}>
                            <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.4} />
                            <span className={s.visuallyHidden}>Yes</span>
                          </span>
                        ) : (
                          <span className={s.cellNo}>
                            <span className={s.visuallyHidden}>No</span>
                          </span>
                        )}
                      </td>
                    ))}
                    <td data-label="Badge">
                      <Pill badge={level.badge} icon={level.icon}>
                        {level.label}
                      </Pill>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* V10 · Statement: one big editorial promise, with what Skillie shows instead */

export function EvidenceStatement({ id }: Props) {
  const assessed = levelOf("assessed")
  const missing = levelOf("missing")
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.statementTop}>
          <Kicker />
          <Heading />
        </div>
        <div className={s.statement}>
          <blockquote className={s.quote}>
            <p>
              We&apos;ll never guess your chance of being hired. We&apos;ll show you{" "}
              <em>what you&apos;ve proven</em> and <em>what&apos;s still missing.</em>
            </p>
            <Soon />
          </blockquote>
          <div className={s.insteadWrap}>
            <p className={s.insteadHead}>
              What Skillie shows instead
              <span className={s.sampleTag}>Sample</span>
            </p>
            <ol className={s.instead}>
              <li>
                <span className={s.insteadLabel}>What you&apos;ve proven</span>
                <span className={s.insteadRow}>
                  React
                  <Pill badge={assessed.badge} icon={assessed.icon}>
                    {assessed.label}
                  </Pill>
                </span>
              </li>
              <li>
                <span className={s.insteadLabel}>What&apos;s missing</span>
                <span className={s.insteadRow}>
                  Git
                  <Pill badge={missing.badge} icon={missing.icon}>
                    {missing.label}
                  </Pill>
                </span>
              </li>
              <li>
                <span className={s.insteadLabel}>What to do next</span>
                <span className={s.insteadRow}>
                  Try a mock interview
                  <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} />
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export const evidenceVersions = [
  {
    id: "panels",
    name: "Panels",
    description:
      "The original. A “My skills” card with an evidence badge per skill, beside a readiness card with a 4-of-6 ring and six areas.",
    Component: EvidencePanels,
  },
  {
    id: "scale",
    name: "Scale",
    description:
      "The four evidence badges from weakest to strongest, with what counts for each and sample skills at every level.",
    Component: EvidenceScale,
  },
  {
    id: "claims",
    name: "Claims",
    description:
      "Resume lines on the left, what backs each one up on the right. Weak and missing claims are flagged. Makes the title literal.",
    Component: EvidenceClaims,
  },
  {
    id: "passport",
    name: "Passport",
    description:
      "An indigo panel with three promises and a sample Skill Passport: ring, skills with badges and a meter for each of the six areas.",
    Component: EvidencePassport,
  },
  {
    id: "map",
    name: "Readiness map",
    description:
      "Six readiness tiles, coloured by strength, each with what counts as evidence and the next thing to do.",
    Component: EvidenceMap,
  },
  {
    id: "switch",
    name: "Switch",
    description:
      "Interactive. The same four skills as a resume shows them (all equal) and as Skillie shows them (with badges and proof). Flip between the two.",
    Component: EvidenceSwitch,
  },
  {
    id: "trail",
    name: "Trail",
    description:
      "Three skills, each with a short timeline of how its evidence built up, where it stands now and the next step.",
    Component: EvidenceTrail,
  },
  {
    id: "gaps",
    name: "Proven and missing",
    description:
      "The readiness view split in two: what you've proven, and what's still missing with the next step for each. Ring on top.",
    Component: EvidenceGaps,
  },
  {
    id: "matrix",
    name: "Matrix",
    description:
      "A real table: skills against skill test, project, mock interview and resume, with the badge each one earns. Labelled cards on phones.",
    Component: EvidenceMatrix,
  },
  {
    id: "statement",
    name: "Statement",
    description:
      "Editorial. One big serif promise (“We'll never guess your chance of being hired”) with three small cards for what Skillie shows instead.",
    Component: EvidenceStatement,
  },
] as const

export type EvidenceVersion = (typeof evidenceVersions)[number]["id"]

/** The landing-page evidence and readiness section. Pick a version from `evidenceVersions`. */
export function EvidenceSection({ version = "panels" }: { version?: EvidenceVersion }) {
  const { Component } = evidenceVersions.find((item) => item.id === version) ?? evidenceVersions[0]
  return <Component id="evidence" />
}
