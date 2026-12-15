"use client"

import { useId, useState } from "react"

import { cn } from "@/lib/utils"

import s from "./v2.module.css"

/** Sample roadmap length for the frontend developer role, in hours. */
const TOTAL_HOURS = 160
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export type Stage = { name: string; state: "done" | "now" | "next" }

const defaultStages: Stage[] = [
  { name: "HTML & CSS foundations", state: "done" },
  { name: "JavaScript core", state: "now" },
  { name: "React and components", state: "next" },
  { name: "Git, testing and deploys", state: "next" },
  { name: "Portfolio project", state: "next" },
]

/** Spread the week's hours over the days: heavier at the weekend, never on Wednesday (exam prep). */
function plan(hours: number) {
  const weights = [1, 1, 0, 1, 1, 2, 2]
  const total = weights.reduce((sum, w) => sum + w, 0)
  return weights.map((w) => Math.round(((hours * w) / total) * 2) / 2)
}

/**
 * Roadmap mock-up with an hours-per-week slider that replans the week and the finish date.
 * The props let a page show a named person's roadmap (as the home page does); the defaults are
 * the generic sample.
 */
export function Planner({
  label = "Roadmap · Frontend developer",
  title = "Your week",
  stages = defaultStages,
  totalHours = TOTAL_HOURS,
  dayNote = "Wednesday is off: you marked it for exam prep.",
}: {
  label?: string
  title?: string
  stages?: Stage[]
  totalHours?: number
  dayNote?: string
} = {}) {
  const [hours, setHours] = useState(8)
  const sliderId = useId()
  const week = plan(hours)
  const weeks = Math.ceil(totalHours / hours)

  return (
    <div className={s.planner}>
      <div className={s.plannerTop}>
        <div>
          <small className={s.monoLabel}>{label}</small>
          <b>{title}</b>
        </div>
        <span className={s.sample}>Sample</span>
      </div>

      <label htmlFor={sliderId} className={s.sliderLabel}>
        <span>I&apos;ve got</span>
        <b>{hours} hrs / week</b>
      </label>
      <input
        id={sliderId}
        type="range"
        min={3}
        max={20}
        step={1}
        value={hours}
        onChange={(event) => setHours(Number(event.target.value))}
        className={s.slider}
        style={{ "--fill": `${((hours - 3) / 17) * 100}%` } as React.CSSProperties}
      />

      <ol className={s.week}>
        {days.map((day, index) => (
          <li key={day}>
            <span className={s.dayBar}>
              <i style={{ height: `${Math.min(100, (week[index] / 5) * 100)}%` }} className={cn(week[index] === 0 && s.dayOff)} />
            </span>
            <small>{day}</small>
            <b>{week[index] === 0 ? "off" : `${week[index]}h`}</b>
          </li>
        ))}
      </ol>
      <p className={s.weekNote}>{dayNote}</p>

      <div className={s.finish}>
        <span>Job-ready in about</span>
        <b>
          {weeks} weeks
        </b>
      </div>

      <ul className={s.stages}>
        {stages.map((stage) => (
          <li key={stage.name} className={s[`stage_${stage.state}`]}>
            <i aria-hidden="true" />
            {stage.name}
            <small>{stage.state === "done" ? "Done" : stage.state === "now" ? "In progress" : "Up next"}</small>
          </li>
        ))}
      </ul>
    </div>
  )
}
