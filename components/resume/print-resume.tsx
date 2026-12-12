"use client"

import { useEffect } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Download01Icon } from "@hugeicons/core-free-icons"

import type { ResumeDocument } from "@/lib/resume/types"
import { Button, buttonVariants } from "@/components/ui/button"

import { ResumePreview } from "./resume-preview"

/** A resume with the print dialog opened for it once its fonts have loaded. */
export function PrintResume({ id, doc }: { id: string; doc: ResumeDocument }) {
  useEffect(() => {
    let cancelled = false
    document.fonts.ready.then(() => {
      // Let the preview fit its text first.
      if (!cancelled) requestAnimationFrame(() => window.print())
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="flex h-svh min-h-0 flex-col gap-3 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-heading text-xl font-semibold">Download PDF</h1>
          <p className="text-sm text-muted-foreground">
            In the print dialog, choose <strong className="font-medium text-foreground">Save as PDF</strong>{" "}
            as the destination.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/dashboard/resumes/${id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Edit resume
          </Link>
          <Button size="sm" onClick={() => window.print()}>
            <HugeiconsIcon icon={Download01Icon} strokeWidth={1.5} data-icon="inline-start" />
            Print again
          </Button>
        </div>
      </div>
      <ResumePreview doc={doc} printable className="min-h-0 flex-1 rounded-[1.25rem] bg-card ring-1 ring-border" />
    </div>
  )
}
