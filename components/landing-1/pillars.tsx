"use client"

import { useState } from "react"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  BookOpen01Icon,
  Briefcase01Icon,
  ChartIncreaseIcon,
  CheckmarkBadge01Icon,
  Clock01Icon,
  Compass01Icon,
  SourceCodeIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import s from "@/components/landing-v2/v2.module.css"

import { AishaLine } from "./aisha"
import x from "./l1.module.css"

type Feature = { name: string; live?: boolean }

/** The six career pillars (docs/product-blueprint.md §4). `live` marks what exists today. */
const pillars: {
  id: string
  name: string
  verb: string
  summary: string
  features: Feature[]
  get: string
  /** What Aisha, the sample student on the home page, did with this pillar */
  aisha: string
  icon: IconSvgElement
  color: "lime" | "sky" | "pink" | "yellow" | "violet" | "orange"
}[] = [
  {
    id: "discover",
    name: "Discover",
    verb: "Choose where you're going",
    summary: "Explore careers by industry and function, see what each role really involves, and pick a target. Or two.",
    features: [
      { name: "Career explorer by industry, function and specialization" },
      { name: "What each role does, and the skills it needs" },
      { name: "Career progression maps and role comparisons" },
      { name: "Transferable skills from what you've already done" },
      { name: "Save more than one career goal" },
    ],
    get: "A clear career goal with a role profile behind it",
    aisha: "compared frontend and UI/UX roles, then picked Frontend developer",
    icon: Compass01Icon,
    color: "lime",
  },
  {
    id: "learn",
    name: "Learn",
    verb: "Know what to learn, and where",
    summary: "Skillie maps your target role to skills, checks what you already know, and finds the best places to learn the rest.",
    features: [
      { name: "Skill gap analysis against your target role" },
      { name: "Optional diagnostic test to skip what you know" },
      { name: "Curated courses, videos, docs, books and practice sites" },
      { name: "Every resource labelled: free or paid, level, length, language" },
      { name: "A roadmap in the right order, sized to your week" },
    ],
    get: "A prioritized list of skills and resources",
    aisha: "skipped HTML and CSS with the diagnostic and started at JavaScript",
    icon: BookOpen01Icon,
    color: "sky",
  },
  {
    id: "practice",
    name: "Practice",
    verb: "Turn knowing into doing",
    summary: "Exercises, coding challenges and real projects with clear rubrics, so you build things you can show.",
    features: [
      { name: "Guided exercises and topic practice" },
      { name: "Coding challenges with hints and feedback" },
      { name: "Role-based project briefs with rubrics" },
      { name: "Submit GitHub repos and live links as proof" },
      { name: "Peer, mentor or AI feedback (clearly labelled)" },
    ],
    get: "Evidence that you can actually apply a skill",
    aisha: "built a budget tracker app in React and submitted the live link",
    icon: SourceCodeIcon,
    color: "pink",
  },
  {
    id: "evaluate",
    name: "Evaluate",
    verb: "Find out where you really stand",
    summary: "Skill tests, aptitude tests, coding assessments and timed mock tests, with explanations for every answer.",
    features: [
      { name: "Skill, topic and role-based tests" },
      { name: "Aptitude and reasoning tests (hello, placements)" },
      { name: "Timed mock tests and coding assessments" },
      { name: "Explanations and results by topic" },
      { name: "Retake history so you can see yourself improve" },
    ],
    get: "An honest view of what you know and what needs work",
    aisha: "scored 82% on the JavaScript skill test",
    icon: CheckmarkBadge01Icon,
    color: "yellow",
  },
  {
    id: "prepare",
    name: "Prepare",
    verb: "Show it off, then ace the interview",
    summary: "Build your resume, portfolio and Skill Passport from real work, then practise interviews until they feel easy.",
    features: [
      { name: "Resume Studio: templates, live preview, PDF", live: true },
      { name: "A resume version for every role you apply to", live: true },
      { name: "Portfolio and shareable Skill Passport" },
      { name: "AI mock interviews: technical, HR and behavioural" },
      { name: "Resume vs job description comparison" },
    ],
    get: "A profile backed by evidence, and interview confidence",
    aisha: "built her resume from her Skill Passport in Resume Studio",
    icon: Briefcase01Icon,
    color: "violet",
  },
  {
    id: "grow",
    name: "Grow",
    verb: "Keep moving after the first job",
    summary: "A weekly plan, progress over time, clans to learn with, and recommendations for your next role.",
    features: [
      { name: "Dashboard, weekly plan and learning calendar" },
      { name: "Skill progress over time" },
      { name: "Achievements, clans and seasonal events" },
      { name: "Next-role recommendations" },
    ],
    get: "A career that keeps levelling up",
    aisha: "not yet. That's for after her first job",
    icon: ChartIncreaseIcon,
    color: "orange",
  },
]

/** Tabbed explorer for the six pillars: pick one, see what it does, its features and what you get. */
export function PillarExplorer() {
  const [id, setId] = useState(pillars[0].id)
  const pillar = pillars.find((item) => item.id === id) ?? pillars[0]
  const index = pillars.indexOf(pillar)

  return (
    <div className={x.pillars}>
      <div className={x.pillarTabs} role="tablist" aria-label="Six career pillars">
        {pillars.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`pillar-tab-${item.id}`}
            aria-selected={item.id === id}
            aria-controls="pillar-panel"
            className={cn(x.pillarTab, item.id === id && x.pillarTabOn)}
            style={item.id === id ? { background: `var(--${item.color})` } : undefined}
            onClick={() => setId(item.id)}
          >
            <span className={x.pillarNum}>0{i + 1}</span>
            <HugeiconsIcon icon={item.icon} size={20} strokeWidth={2} />
            {item.name}
          </button>
        ))}
      </div>

      <div
        id="pillar-panel"
        role="tabpanel"
        aria-labelledby={`pillar-tab-${pillar.id}`}
        className={cn(x.pillarPanel, s[`bg_${pillar.color}`])}
        key={pillar.id}
      >
        <div className={x.pillarMain}>
          <p className={x.pillarStep}>
            Pillar {index + 1} of 6 · {pillar.name}
          </p>
          <h3>{pillar.verb}</h3>
          <p className={x.pillarSummary}>{pillar.summary}</p>
          <div className={x.pillarGet}>
            <small>You get</small>
            <b>{pillar.get}</b>
          </div>
          <AishaLine>{pillar.aisha}</AishaLine>
        </div>
        <ul className={x.pillarFeatures}>
          {pillar.features.map((feature) => (
            <li key={feature.name}>
              <span className={x.featureTick}>
                <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.4} />
              </span>
              <span className={x.featureName}>{feature.name}</span>
              {feature.live ? (
                <span className={s.live}>Live</span>
              ) : (
                <span className={s.soon}>
                  <HugeiconsIcon icon={Clock01Icon} size={13} strokeWidth={2} />
                  Soon
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
