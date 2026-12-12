import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import s from "./how.module.css"

/** A small "Sample" mock-up of what each step leaves you with. Used by Stepper and Outputs. */
export function StepSample({ index, className }: { index: number; className?: string }) {
  return (
    <div className={cn(s.sample, className)}>
      <div className={s.sampleHead}>
        <span className={s.sampleTitle}>{sampleTitles[index]}</span>
        <span className={s.sampleTag}>Sample</span>
      </div>
      {sampleBodies[index]}
    </div>
  )
}

const sampleTitles = ["Target role", "Skill gap", "This week", "Evidence", "Resume"]

function Done() {
  return (
    <span className={s.sampleDone}>
      <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.4} />
    </span>
  )
}

const sampleBodies = [
  <div key="role">
    <p className={s.sampleBig}>Frontend developer</p>
    <p className={s.sampleSmall}>Also saved</p>
    <div className={s.sampleChips}>
      <span>Data analyst</span>
      <span>UI/UX designer</span>
    </div>
  </div>,

  <ul key="gap" className={s.sampleRows}>
    <li>
      HTML &amp; CSS <span className={cn(s.pill, s.pillHave)}>Have</span>
    </li>
    <li>
      JavaScript <span className={cn(s.pill, s.pillLearning)}>Learning</span>
    </li>
    <li>
      React <span className={cn(s.pill, s.pillMissing)}>Missing</span>
    </li>
  </ul>,

  <ul key="week" className={s.sampleTasks}>
    <li className={s.taskDone}>
      <Done />
      <span>
        JavaScript core: functions
        <small>about 40 min</small>
      </span>
    </li>
    <li>
      <span className={s.sampleOpen} />
      <span>
        Practice set: array methods
        <small>about 25 min</small>
      </span>
    </li>
  </ul>,

  <ul key="proof" className={s.sampleRows}>
    <li>
      <span>
        <small>Project</small>
        Portfolio site
      </span>
      <span className={cn(s.pill, s.pillHave)}>Reviewed</span>
    </li>
    <li>
      <span>
        <small>Test</small>
        JavaScript core
      </span>
      <span className={cn(s.pill, s.pillHave)}>Passed</span>
    </li>
  </ul>,

  <div key="resume">
    <p className={s.sampleSmall}>Projects</p>
    <p className={s.sampleLine}>
      <b>Portfolio site.</b> Responsive, built with HTML, CSS and JavaScript.
    </p>
    <p className={s.sampleLinked}>
      <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.4} />
      Linked to reviewed project
    </p>
    <p className={s.sampleSoon}>
      <HugeiconsIcon icon={Clock01Icon} size={12} strokeWidth={2} />
      Mock interview · coming soon
    </p>
  </div>,
]
