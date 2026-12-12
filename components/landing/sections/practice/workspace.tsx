"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { modes, tone } from "./data"
import { Screen } from "./mocks"
import s from "./practice.module.css"

/** V2 · Workspace: pick one of the four ways to practise and see a sample of it. */
export function PracticeWorkspaceTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const current = modes[active]

  /** Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = modes.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className={s.workspace}>
      <div className={s.wsTabs} role="tablist" aria-label="Ways to practise" onKeyDown={onKeyDown}>
        {modes.map((mode, index) => (
          <button
            key={mode.kind}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className={s.wsTab}
            style={tone(mode.tone)}
            onClick={() => setActive(index)}
          >
            <span className={s.wsIcon}>
              <HugeiconsIcon icon={mode.icon} size={20} strokeWidth={1.8} />
            </span>
            {mode.name}
          </button>
        ))}
      </div>

      <div
        key={current.kind}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className={cn(s.wsPanel, s.swap)}
        style={tone(current.tone)}
      >
        <div className={s.wsText}>
          <span className={s.soonPill}>
            <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
            Coming soon
          </span>
          <h3>{current.name}</h3>
          <p>{current.body}</p>
          <ul className={s.features}>
            {current.features.map((feature) => (
              <li key={feature}>
                <span>
                  <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <Screen kind={current.kind} className={s.wsScreen} />
      </div>
    </div>
  )
}
