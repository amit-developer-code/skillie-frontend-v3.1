"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, FlashIcon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { roles, STAGES } from "./data"
import { EvidenceBadge } from "./icons"
import s from "./v2.module.css"

/** Hero mock-up: pick a role, see a sample skill gap, stage and next move for it. */
export function RolePicker() {
  const [id, setId] = useState(roles[0].id)
  const role = roles.find((item) => item.id === id) ?? roles[0]

  return (
    <div className={s.picker}>
      <div className={s.pickerTabs} role="radiogroup" aria-label="Pick a sample role">
        {roles.map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={item.id === id}
            className={cn(s.pickerTab, item.id === id && s.pickerTabOn)}
            onClick={() => setId(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={s.gapCard} key={role.id}>
        <div className={s.gapTop}>
          <div>
            <small className={s.monoLabel}>Your gap for</small>
            <b>{role.name}</b>
          </div>
          <span className={s.sample}>Sample</span>
        </div>

        <div className={s.stageRow}>
          <span>
            Stage {role.stage} of {STAGES} · {role.stageName}
          </span>
          <div className={s.stageBar} aria-hidden="true">
            {Array.from({ length: STAGES }, (_, index) => (
              <i key={index} className={cn(index < role.stage - 1 && s.done, index === role.stage - 1 && s.now)} />
            ))}
          </div>
        </div>

        <ul className={s.gapSkills}>
          {role.skills.map((skill) => (
            <li key={skill.name}>
              <span>{skill.name}</span>
              <EvidenceBadge evidence={skill.evidence} />
            </li>
          ))}
        </ul>

        <div className={s.nextMove}>
          <span className={s.nextIcon}>
            <HugeiconsIcon icon={FlashIcon} size={18} strokeWidth={2} />
          </span>
          <div>
            <small>Next move</small>
            <b>{role.next.title}</b>
          </div>
          <span className={s.nextTime}>
            {role.next.time}
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </div>
  )
}
