"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { num, pillars, tone } from "./data"
import s from "./pillars.module.css"

/** V4 · Explorer: six icon tabs open a detail panel for each pillar. */
export function PillarExplorer() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const current = pillars[active]

  /** Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = pillars.length - 1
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
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className={s.explorer}>
      <div className={s.exTabs} role="tablist" aria-label="The six pillars" onKeyDown={onKeyDown}>
        {pillars.map((pillar, index) => (
          <button
            key={pillar.name}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className={s.exTab}
            style={tone(pillar.tone)}
            onClick={() => setActive(index)}
          >
            <span className={s.exTabIcon}>
              <HugeiconsIcon icon={pillar.icon} size={22} strokeWidth={1.8} />
            </span>
            {pillar.name}
          </button>
        ))}
      </div>

      <div
        key={current.name}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className={cn(s.exPanel, s.swap)}
        style={tone(current.tone)}
      >
        <div>
          <p className={s.exNum}>
            {num(active)} / {num(pillars.length - 1)}
          </p>
          <h3 className={s.exName}>{current.name}</h3>
          <p className={s.exSummary}>{current.summary}</p>
          <ul className={s.checks}>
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

        <div className={s.exCard}>
          <span className={s.exBigIcon}>
            <HugeiconsIcon icon={current.icon} size={30} strokeWidth={1.7} />
          </span>
          <p className={s.label}>You get</p>
          <p className={s.exOutput}>{current.output}</p>
          {current.live ? (
            <span className={s.status}>
              <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} />
              Live now: {current.live}
            </span>
          ) : (
            <span className={cn(s.status, s.statusSoon)}>
              <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} />
              Coming soon
            </span>
          )}
          <Link href="/signup" className={s.textLink}>
            {current.live ? `Try ${current.live}` : "Get started free"}
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
