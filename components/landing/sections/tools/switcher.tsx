"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { LayoutTwoColumnIcon, Menu01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { ResumeSheet } from "./mocks"
import s from "./tools.module.css"

const templates = [
  { id: "sidebar", name: "Sidebar", icon: LayoutTwoColumnIcon },
  { id: "timeline", name: "Timeline", icon: Menu01Icon },
] as const

/** V7 · Switcher: the same sample resume in the builder's two templates. */
export function TemplateSwitcher() {
  const [template, setTemplate] = useState<(typeof templates)[number]["id"]>("sidebar")
  return (
    <div className={s.swWrap}>
      <div className={s.swToggle} role="group" aria-label="Resume template">
        {templates.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={template === item.id}
            className={s.swButton}
            onClick={() => setTemplate(item.id)}
          >
            <HugeiconsIcon icon={item.icon} size={16} strokeWidth={2} />
            {item.name}
          </button>
        ))}
        <span className={s.sampleTag}>Sample</span>
      </div>
      <div className={s.swStage} aria-hidden="true">
        <ResumeSheet key={template} template={template} className={cn(s.swSheet, s.swap)} />
      </div>
    </div>
  )
}
