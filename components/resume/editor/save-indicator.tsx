"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import type { SaveStatus } from "./use-resume-editor"

/** "Saving…" / "Saved", or the save error with a Retry button. Shows nothing for a conflict (that has its own banner). */
export function SaveIndicator({ status, onRetry }: { status: SaveStatus; onRetry: () => void }) {
  if (status.state === "error") {
    return (
      <span role="alert" className="flex min-w-0 items-center gap-2 text-sm text-destructive">
        <span className="truncate">{status.message}</span>
        <Button variant="ghost" size="xs" onClick={onRetry}>
          Retry
        </Button>
      </span>
    )
  }
  if (status.state === "conflict") return null
  return (
    <span aria-live="polite" className="flex items-center gap-1.5 text-sm text-muted-foreground">
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", status.state === "saving" ? "bg-brand-500" : "bg-emerald-500")}
      />
      {status.state === "saving" ? "Saving…" : "Saved"}
    </span>
  )
}
