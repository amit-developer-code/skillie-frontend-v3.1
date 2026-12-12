"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { BUILDER_HREF, tone, tools } from "./data"
import { Screen } from "./mocks"
import { Status } from "./status"
import s from "./tools.module.css"

/** V2 · Showcase: pick one of the four tools and see a sample of it. */
export function ToolsShowcaseTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const current = tools[active]

  /** Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = tools.length - 1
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
    <div className={s.showcase}>
      <div className={s.scTabs} role="tablist" aria-label="Career tools" onKeyDown={onKeyDown}>
        {tools.map((tool, index) => (
          <button
            key={tool.kind}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className={s.scTab}
            style={tone(tool.tone)}
            onClick={() => setActive(index)}
          >
            <span className={s.icon}>
              <HugeiconsIcon icon={tool.icon} size={20} strokeWidth={1.8} />
            </span>
            <span className={s.scTabText}>
              {tool.name}
              <small>{tool.live ? "Available now" : "Coming soon"}</small>
            </span>
          </button>
        ))}
      </div>

      <div
        key={current.kind}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className={cn(s.scPanel, s.swap)}
        style={tone(current.tone)}
      >
        <div className={s.scText}>
          <Status live={current.live} />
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
          {current.live && (
            <Link href={BUILDER_HREF} className={s.btnPrimary}>
              Try the resume builder
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </Link>
          )}
        </div>
        <Screen kind={current.kind} className={s.scScreen} />
      </div>
    </div>
  )
}
