"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Download01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { sample } from "@/lib/resume/document"
import { Button } from "@/components/ui/button"

import { ResumePreview } from "./resume-preview"
import { ResumeThumbnail } from "./resume-thumbnail"
import { TEMPLATES } from "./templates"

const SAMPLE = sample()

/** Browse the templates with the sample resume, at full size on the right. */
export function TemplateGallery() {
  const [templateId, setTemplateId] = useState(TEMPLATES[0].id)
  const doc = { ...SAMPLE, template: templateId }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <div
        role="radiogroup"
        aria-label="Template"
        className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1"
      >
        {TEMPLATES.map((tpl) => {
          const active = tpl.id === templateId
          return (
            <button
              key={tpl.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTemplateId(tpl.id)}
              className={cn(
                "flex flex-col overflow-hidden rounded-[1.25rem] bg-card text-left ring-1 ring-border transition-shadow duration-150 ease-out outline-none hover:shadow-elevation-1 focus-visible:ring-2 focus-visible:ring-ring",
                active && "ring-2 ring-primary"
              )}
            >
              <span className="flex h-40 justify-center overflow-hidden bg-muted px-4 pt-4">
                <ResumeThumbnail doc={SAMPLE} template={tpl.id} scale={0.25} className="shadow-elevation-1" />
              </span>
              <span className="flex flex-col gap-0.5 px-4 pt-3 pb-4">
                <span className="text-sm font-semibold">{tpl.name}</span>
                <span className="text-xs text-muted-foreground">{tpl.description}</span>
              </span>
            </button>
          )
        })}
      </div>

      <ResumePreview
        doc={doc}
        printable
        className="h-[calc(100svh-12rem)] min-h-[480px] rounded-[1.25rem] bg-card ring-1 ring-border"
        toolbar={
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <HugeiconsIcon icon={Download01Icon} strokeWidth={1.5} data-icon="inline-start" />
            Sample PDF
          </Button>
        }
      />
    </div>
  )
}
