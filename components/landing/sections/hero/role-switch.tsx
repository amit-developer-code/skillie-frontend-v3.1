"use client"

import { useState, type CSSProperties } from "react"
import Link from "next/link"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { Add01Icon, ArrowRight01Icon, Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import s from "./hero.module.css"

type Status = "have" | "learning" | "missing"

const statuses: Record<Status, { label: string; icon: IconSvgElement; tone: string }> = {
  have: { label: "You have it", icon: Tick02Icon, tone: "mint" },
  learning: { label: "Learning", icon: Clock01Icon, tone: "butter" },
  missing: { label: "To learn", icon: Add01Icon, tone: "rose" },
}

/** Sample skill gaps per role. Illustrative only: the card is tagged "Sample". */
const roles: {
  role: string
  skills: [string, Status][]
  steps: { title: string; how: string; kind: string }[]
}[] = [
  {
    role: "Frontend developer",
    skills: [
      ["HTML & CSS", "have"],
      ["Git", "have"],
      ["JavaScript", "learning"],
      ["React", "missing"],
      ["Testing", "missing"],
    ],
    steps: [
      { title: "JavaScript core", how: "Free docs, then a practice set", kind: "Practice" },
      { title: "React and components", how: "A guided course, step by step", kind: "Course" },
      { title: "Portfolio project", how: "Build and deploy a small app", kind: "Project" },
    ],
  },
  {
    role: "Data analyst",
    skills: [
      ["Excel", "have"],
      ["SQL", "learning"],
      ["Statistics basics", "missing"],
      ["Python for data", "missing"],
      ["Dashboards", "missing"],
    ],
    steps: [
      { title: "SQL joins and grouping", how: "Short lessons with query drills", kind: "Practice" },
      { title: "Statistics basics", how: "A beginner course in plain language", kind: "Course" },
      { title: "Dashboard project", how: "Answer real questions with real data", kind: "Project" },
    ],
  },
  {
    role: "UI/UX designer",
    skills: [
      ["Visual basics", "have"],
      ["Figma", "learning"],
      ["User research", "missing"],
      ["Prototyping", "missing"],
      ["Case studies", "missing"],
    ],
    steps: [
      { title: "Figma, start to finish", how: "Official guides, then copy-work", kind: "Docs" },
      { title: "User research", how: "Run three short interviews", kind: "Practice" },
      { title: "First case study", how: "Redesign one flow and write it up", kind: "Project" },
    ],
  },
]

function tone(name: string) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}

/** The V3 visual: pick a role, see a sample skill gap and the first steps of its roadmap. */
export function RoleSwitch() {
  const [active, setActive] = useState(0)
  const current = roles[active]

  return (
    <div className={s.gapCard}>
      <div className={s.roles} role="group" aria-label="Sample role">
        {roles.map((item, index) => (
          <button
            key={item.role}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {item.role}
          </button>
        ))}
      </div>

      <div key={current.role} className={s.swap} aria-live="polite">
        <div className={s.cardHead}>
          <div>
            <p className={s.eyebrow}>Skill gap for</p>
            <p className={s.cardTitle}>{current.role}</p>
          </div>
          <span className={s.sampleTag}>Sample</span>
        </div>

        <ul className={s.skills} aria-label="Skills this role needs">
          {current.skills.map(([skill, status]) => (
            <li key={skill} className={s.skill} style={tone(statuses[status].tone)}>
              <span className={s.statusIcon}>
                <HugeiconsIcon icon={statuses[status].icon} size={13} strokeWidth={2} />
              </span>
              {skill}
              <span className="sr-only">: {statuses[status].label}</span>
            </li>
          ))}
        </ul>
        <p className={s.legend} aria-hidden="true">
          {(Object.keys(statuses) as Status[]).map((status) => (
            <span key={status} style={tone(statuses[status].tone)}>
              <span className={s.statusIcon}>
                <HugeiconsIcon icon={statuses[status].icon} size={13} strokeWidth={2} />
              </span>
              {statuses[status].label}
            </span>
          ))}
        </p>

        <p className={s.label}>Your first steps</p>
        <ol className={s.steps}>
          {current.steps.map((step, index) => (
            <li key={step.title} className={s.step}>
              <span className={s.stepNum}>{index + 1}</span>
              <span className={s.stepText}>
                <b>{step.title}</b>
                <small>{step.how}</small>
              </span>
              <span className={s.kind}>{step.kind}</span>
            </li>
          ))}
        </ol>

        <Link href={`/signup?role=${encodeURIComponent(current.role)}`} className={s.gapCta}>
          Get the full roadmap
          <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
        </Link>
      </div>
    </div>
  )
}
