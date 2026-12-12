"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Shield01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { rewards } from "./data"
import { RewardScreen } from "./mocks"
import { Soon } from "./parts"
import s from "./rewards.module.css"

/** V5 · Arcade: pick one reward and see how you earn it, what it can't do, and a sample. */
export function RewardsArcadeTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const current = rewards[active]

  /** Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = rewards.length - 1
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
    <div className={s.arcade}>
      <div className={s.arTabs} role="tablist" aria-label="Rewards" onKeyDown={onKeyDown}>
        {rewards.map((reward, index) => (
          <button
            key={reward.kind}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className={s.arTab}
            onClick={() => setActive(index)}
          >
            <span className={s.icon}>
              <HugeiconsIcon icon={reward.icon} size={20} strokeWidth={1.8} />
            </span>
            {reward.name}
          </button>
        ))}
      </div>

      <div
        key={current.kind}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className={cn(s.arPanel, s.swap)}
      >
        <div className={s.arText}>
          <Soon />
          <h3>{current.name}</h3>
          <p>{current.body}</p>
          <p className={s.miniLabelDark}>How it works</p>
          <ul className={s.ticks}>
            {current.earn.map((item) => (
              <li key={item}>
                <span>
                  <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className={s.guard}>
            <HugeiconsIcon icon={Shield01Icon} size={16} strokeWidth={2} />
            {current.guard}
          </p>
        </div>
        <RewardScreen kind={current.kind} className={s.arScreen} />
      </div>
    </div>
  )
}
