"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { StepSample } from "./samples"
import { num, steps, tone } from "./steps"
import { Status } from "./status"
import s from "./how.module.css"

/** V3 · Stepper: a five-step wizard bar; each step opens a panel with what you do and what you leave with. */
export function HowStepperTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const current = steps[active]
  const last = steps.length - 1

  function go(next: number, focus = false) {
    setActive(next)
    if (focus) tabs.current[next]?.focus()
  }

  /** Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    go(next, true)
  }

  return (
    <div className={s.stepper}>
      <div className={s.stepTabs} role="tablist" aria-label="The five steps" onKeyDown={onKeyDown}>
        {steps.map((step, index) => (
          <button
            key={step.title}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className={cn(s.stepTab, index < active && s.stepTabPast)}
            style={tone(step.tone)}
            onClick={() => go(index)}
          >
            <span className={s.stepTabNum}>{num(index)}</span>
            <span className={s.stepTabName}>{step.short}</span>
          </button>
        ))}
      </div>

      <div
        key={current.title}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className={cn(s.stepPanel, s.swap)}
        style={tone(current.tone)}
      >
        <div className={s.stepPanelText}>
          <p className={s.stepOf}>
            Step {active + 1} of {steps.length}
          </p>
          <h3>{current.title}</h3>
          <p className={s.stepBody}>{current.body}</p>
          <p className={s.stepDetail}>{current.detail}</p>
          <p className={s.leaves}>
            <span className={s.label}>You leave with</span>
            {current.leaves}
          </p>
          <div className={s.stepPanelFoot}>
            <Status live={current.live} />
            <div className={s.stepNav}>
              <button
                type="button"
                className={s.navButton}
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label="Previous step"
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={2} />
              </button>
              <button
                type="button"
                className={s.navButton}
                onClick={() => go(active + 1)}
                disabled={active === last}
                aria-label="Next step"
              >
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
        <StepSample index={active} className={s.stepPanelSample} />
      </div>
    </div>
  )
}
