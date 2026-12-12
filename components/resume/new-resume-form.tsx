"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"

import { cn } from "@/lib/utils"
import { sample } from "@/lib/resume/document"
import { createResume, type NewResumeInput } from "@/lib/api/resumes"
import { Button } from "@/components/ui/button"

import { ResumeThumbnail } from "./resume-thumbnail"
import { TEMPLATES } from "./templates"

const SAMPLE = sample()

const STARTS: { value: NewResumeInput["from"]; title: string; description: string }[] = [
  { value: "profile", title: "From my profile", description: "Everything on your profile page is filled in for you." },
  { value: "blank", title: "Blank", description: "Start with empty sections." },
  { value: "import", title: "Import a file", description: "A .json resume exported from Skillie, or a JSON Resume file." },
]

const cardClass =
  "flex flex-col overflow-hidden rounded-[1.25rem] bg-card text-left ring-1 ring-border transition-shadow duration-150 ease-out outline-none hover:shadow-elevation-1 focus-visible:ring-2 focus-visible:ring-ring"

export function NewResumeForm({ used, limit }: { used: number; limit: number }) {
  const router = useRouter()
  const [template, setTemplate] = useState(TEMPLATES[0].id)
  const [from, setFrom] = useState<NewResumeInput["from"]>("profile")
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState("")
  const [pending, startTransition] = useTransition()
  const missingFile = from === "import" && !file

  function create() {
    setError("")
    startTransition(async () => {
      const importText = from === "import" && file ? await file.text() : undefined
      const result = await createResume({ from, template, importText })
      if (result.ok) router.push(`/dashboard/resumes/${result.id}`)
      else setError(result.error)
    })
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">1. Choose a template</h2>
        <div role="radiogroup" aria-label="Template" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              role="radio"
              aria-checked={tpl.id === template}
              onClick={() => setTemplate(tpl.id)}
              className={cn(cardClass, tpl.id === template && "ring-2 ring-primary")}
            >
              <span className="flex h-44 justify-center overflow-hidden bg-muted px-4 pt-4">
                <ResumeThumbnail doc={SAMPLE} template={tpl.id} scale={0.25} className="shadow-elevation-1" />
              </span>
              <span className="flex flex-col gap-0.5 px-4 pt-3 pb-4">
                <span className="text-sm font-semibold">{tpl.name}</span>
                <span className="text-xs text-muted-foreground">{tpl.description}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">2. Start from</h2>
        <div role="radiogroup" aria-label="Start from" className="grid gap-4 sm:grid-cols-3">
          {STARTS.map((start) => (
            <button
              key={start.value}
              type="button"
              role="radio"
              aria-checked={start.value === from}
              onClick={() => setFrom(start.value)}
              className={cn(cardClass, "gap-1 px-5 py-4", start.value === from && "ring-2 ring-primary")}
            >
              <span className="text-sm font-semibold">{start.title}</span>
              <span className="text-xs text-muted-foreground">{start.description}</span>
            </button>
          ))}
        </div>
        {from === "import" && (
          <label className="flex flex-col gap-2 text-sm">
            <span className="text-xs/relaxed font-medium">Resume file (.json)</span>
            <input
              type="file"
              accept="application/json,.json"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              className="text-sm file:mr-3 file:h-9 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:font-medium file:text-secondary-foreground"
            />
          </label>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <span className="text-sm text-muted-foreground">
          {used} of {limit} resumes used on the free plan
        </span>
        <div className="flex items-center gap-3">
          {error && (
            <span role="alert" className="text-sm text-destructive">
              {error}
            </span>
          )}
          <Button onClick={create} disabled={pending || missingFile}>
            {pending ? "Creating…" : "Create resume"}
          </Button>
        </div>
      </div>
    </div>
  )
}
