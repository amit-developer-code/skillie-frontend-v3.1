import { HugeiconsIcon } from "@hugeicons/react"
import {
  AlertCircleIcon,
  Calendar03Icon,
  CheckmarkBadge01Icon,
  Folder01Icon,
  Link01Icon,
  Share08Icon,
  Target02Icon,
  Tick02Icon,
  UserIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import type { Kind } from "./data"
import s from "./tools.module.css"

const titles: Record<Kind, string> = {
  resume: "Resume Studio · Frontend developer",
  portfolio: "Portfolio · Projects",
  passport: "Skill Passport",
  tracker: "Applications",
}

/** A small window with a sample of one tool. Decorative: every piece of data in it is made up. */
export function Screen({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <div className={cn(s.screen, className)} aria-hidden="true">
      <div className={s.screenBar}>
        <span className={s.screenDots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.screenTitle}>{titles[kind]}</span>
        <span className={s.sampleTag}>Sample</span>
      </div>
      <div className={s.screenBody}>
        {kind === "resume" && <ResumeSheet />}
        {kind === "portfolio" && <Portfolio />}
        {kind === "passport" && <Passport />}
        {kind === "tracker" && <Tracker />}
      </div>
    </div>
  )
}

/** A miniature resume page, in the spirit of the builder's "sidebar" or "timeline" template. */
export function ResumeSheet({
  className,
  template = "sidebar",
}: {
  className?: string
  template?: "sidebar" | "timeline"
}) {
  if (template === "timeline") {
    return (
      <div className={cn(s.sheet, s.sheetTimeline, className)}>
        <div className={s.sheetMain}>
          <div className={s.tlHead}>
            <b className={s.sheetName}>Aisha Khan</b>
            <span className={s.sheetRole}>Frontend developer</span>
            <span className={s.tlChips}>
              <span>React</span>
              <span>TypeScript</span>
              <span>CSS</span>
            </span>
          </div>
          <b className={s.sheetLabel}>Experience</b>
          <ol className={s.tl}>
            <li>
              <span className={s.sheetItem}>Intern · Web team</span>
              <i style={{ width: "92%" }} />
              <i style={{ width: "70%" }} />
            </li>
            <li>
              <span className={s.sheetItem}>Budget tracker app</span>
              <i style={{ width: "85%" }} />
              <i style={{ width: "50%" }} />
            </li>
            <li>
              <span className={s.sheetItem}>B.Sc. Computer Science</span>
              <i style={{ width: "60%" }} />
            </li>
          </ol>
        </div>
      </div>
    )
  }
  return (
    <div className={cn(s.sheet, className)}>
      <div className={s.sheetSide}>
        <span className={s.sheetAvatar}>
          <HugeiconsIcon icon={UserIcon} size={18} strokeWidth={1.8} />
        </span>
        <b className={s.sheetLabel}>Skills</b>
        <span className={s.sheetChip}>React</span>
        <span className={s.sheetChip}>TypeScript</span>
        <span className={s.sheetChip}>CSS</span>
        <b className={s.sheetLabel}>Contact</b>
        <i style={{ width: "90%" }} />
        <i style={{ width: "70%" }} />
      </div>
      <div className={s.sheetMain}>
        <b className={s.sheetName}>Aisha Khan</b>
        <span className={s.sheetRole}>Frontend developer</span>
        <b className={s.sheetLabel}>Experience</b>
        <span className={s.sheetItem}>Intern · Web team</span>
        <i style={{ width: "95%" }} />
        <i style={{ width: "80%" }} />
        <i style={{ width: "60%" }} />
        <b className={s.sheetLabel}>Projects</b>
        <span className={s.sheetItem}>Budget tracker app</span>
        <i style={{ width: "90%" }} />
        <i style={{ width: "55%" }} />
      </div>
    </div>
  )
}

function Portfolio() {
  return (
    <div className={s.portfolio}>
      {[
        { name: "Budget tracker", note: "React · live link", reviewed: true },
        { name: "Weather dashboard", note: "TypeScript · repo", reviewed: false },
      ].map((project) => (
        <div key={project.name} className={s.project}>
          <span className={s.projectArt}>
            <HugeiconsIcon icon={Folder01Icon} size={20} strokeWidth={1.8} />
          </span>
          <b>{project.name}</b>
          <small>
            <HugeiconsIcon icon={Link01Icon} size={12} strokeWidth={2} />
            {project.note}
          </small>
          {project.reviewed && (
            <span className={s.reviewed}>
              <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.4} />
              Reviewed
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

const passportSkills = [
  { skill: "JavaScript", evidence: "Assessed", level: "strong" },
  { skill: "React", evidence: "Shown in a project", level: "some" },
  { skill: "Figma", evidence: "Self-declared", level: "self" },
] as const

function Passport() {
  return (
    <div className={s.passport}>
      <div className={s.passportHead}>
        <span className={s.sheetAvatar}>
          <HugeiconsIcon icon={UserIcon} size={18} strokeWidth={1.8} />
        </span>
        <div>
          <b>Aisha Khan</b>
          <small>Target role: Frontend developer</small>
        </div>
      </div>
      <ul className={s.passportList}>
        {passportSkills.map((row) => (
          <li key={row.skill}>
            <span>{row.skill}</span>
            <span className={cn(s.evidence, s[`evidence_${row.level}`])}>
              {row.level === "self" ? (
                <HugeiconsIcon icon={UserIcon} size={12} strokeWidth={2.2} />
              ) : (
                <HugeiconsIcon icon={CheckmarkBadge01Icon} size={12} strokeWidth={2.2} />
              )}
              {row.evidence}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Tracker() {
  return (
    <div className={s.tracker}>
      {[
        { column: "Saved", cards: ["UI developer"] },
        { column: "Applied", cards: ["Frontend intern", "Junior web dev"] },
        { column: "Interview", cards: ["React developer"], date: "Thu · 10:30" },
      ].map((col) => (
        <div key={col.column} className={s.trackerCol}>
          <span className={s.trackerHead}>
            {col.column} <em>{col.cards.length}</em>
          </span>
          {col.cards.map((card) => (
            <span key={card} className={s.trackerCard}>
              {card}
              {col.date && (
                <small>
                  <HugeiconsIcon icon={Calendar03Icon} size={11} strokeWidth={2} />
                  {col.date}
                </small>
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

/** The four evidence labels (blueprint §10). Each pairs a colour with an icon and a word. */
export const evidenceKinds = {
  assessed: { label: "Assessed", note: "Passed a Skillie test", icon: CheckmarkBadge01Icon },
  project: { label: "Shown in a project", note: "Used in a reviewed project", icon: Folder01Icon },
  self: { label: "Self-declared", note: "You said so; not proven yet", icon: UserIcon },
  missing: { label: "Missing evidence", note: "Your target role needs it", icon: AlertCircleIcon },
} as const

export type EvidenceKind = keyof typeof evidenceKinds

const passportRows: { skill: string; kind: EvidenceKind }[] = [
  { skill: "JavaScript", kind: "assessed" },
  { skill: "HTML and CSS", kind: "assessed" },
  { skill: "React", kind: "project" },
  { skill: "Git", kind: "project" },
  { skill: "Figma", kind: "self" },
  { skill: "Testing", kind: "missing" },
]

export function EvidenceBadge({ kind }: { kind: EvidenceKind }) {
  const item = evidenceKinds[kind]
  return (
    <span className={cn(s.evidence, s[`ev_${kind}`])}>
      <HugeiconsIcon icon={item.icon} size={12} strokeWidth={2.2} />
      {item.label}
    </span>
  )
}

/** A large sample Skill Passport (V11). Decorative: the person and results are made up. */
export function PassportCard({ className }: { className?: string }) {
  return (
    <div className={cn(s.pp, className)} aria-hidden="true">
      <div className={s.ppTop}>
        <span className={s.ppAvatar}>
          <HugeiconsIcon icon={UserIcon} size={22} strokeWidth={1.8} />
        </span>
        <div className={s.ppWho}>
          <b>Aisha Khan</b>
          <small>
            <HugeiconsIcon icon={Target02Icon} size={12} strokeWidth={2} />
            Target role: Frontend developer
          </small>
        </div>
        <span className={s.sampleTag}>Sample</span>
      </div>
      <ul className={s.ppList}>
        {passportRows.map((row) => (
          <li key={row.skill}>
            <span>{row.skill}</span>
            <EvidenceBadge kind={row.kind} />
          </li>
        ))}
      </ul>
      <div className={s.ppFoot}>
        <span>
          <HugeiconsIcon icon={Share08Icon} size={14} strokeWidth={2} />
          Share with a link
        </span>
        <span>
          <HugeiconsIcon icon={ViewIcon} size={14} strokeWidth={2} />
          Visible to: people with the link
        </span>
      </div>
    </div>
  )
}
