"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { answers, num, tone } from "./answers"
import s from "./promise.module.css"

/** V7 · Tabs: pick one of the six answers to see what it means and what you get. */
export function PromiseTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const current = answers[active]

  /** Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = answers.length - 1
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
    <div className={s.tabsGrid}>
      <div className={s.tabList} role="tablist" aria-label="The six answers" onKeyDown={onKeyDown}>
        {answers.map((item, index) => (
          <button
            key={item.title}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className={s.tab}
            style={tone(item.tone)}
            onClick={() => setActive(index)}
          >
            <span className={s.tabNum}>{num(index)}</span>
            {item.title}
          </button>
        ))}
      </div>

      <div
        key={current.title}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className={cn(s.tabPanel, s.swap)}
        style={tone(current.tone)}
      >
        <div className={s.tabPanelTop}>
          <span className={s.tabIcon}>
            <HugeiconsIcon icon={current.icon} size={28} strokeWidth={1.8} />
          </span>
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
        </div>
        <p className={s.tabQuestion}>{current.question}</p>
        <h3>{current.title}</h3>
        <p className={s.tabDetail}>{current.detail}</p>
        <ul className={s.gets}>
          {current.gets.map((get) => (
            <li key={get}>
              <span>
                <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} />
              </span>
              {get}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
