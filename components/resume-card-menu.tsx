"use client"

import { useRef, useState, useTransition } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Copy01Icon,
  Delete02Icon,
  Download01Icon,
  MoreHorizontalIcon,
  PencilEdit01Icon,
} from "@hugeicons/core-free-icons"

import { useRouter } from "next/navigation"

import { deleteResume, duplicateResume, renameResume, restoreResume } from "@/lib/api/resumes"
import { useToast } from "@/components/toast"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

const menuItemClass =
  "h-10 gap-3 rounded-lg px-3 text-sm [&_svg:not([class*='size-'])]:size-4"

export function ResumeCardMenu({
  id,
  title,
  canDuplicate,
}: {
  id: string
  title: string
  /** False when the plan's resume limit is reached. */
  canDuplicate: boolean
}) {
  const toast = useToast()
  const router = useRouter()
  const renameDialog = useRef<HTMLDialogElement>(null)
  const [renameError, setRenameError] = useState("")
  const [pending, startTransition] = useTransition()

  function run(action: () => Promise<{ ok: true } | { ok: false; error: string }>, done?: () => void) {
    startTransition(async () => {
      const result = await action()
      if (result.ok) {
        // Re-fetch the dashboard so the list and the usage count are current.
        router.refresh()
        done?.()
      } else toast(result.error)
    })
  }

  function remove() {
    run(
      () => deleteResume(id),
      () =>
        toast(`Deleted “${title}”`, () =>
          run(() => restoreResume(id))
        )
    )
  }

  function rename(form: FormData) {
    const next = String(form.get("title") ?? "").trim()
    if (!next) {
      setRenameError("Enter a name.")
      return
    }
    run(
      () => renameResume(id, next),
      () => renameDialog.current?.close()
    )
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="-mr-2 text-muted-foreground hover:text-accent-foreground"
              aria-label={`More actions for ${title}`}
              disabled={pending}
            />
          }
        >
          <HugeiconsIcon icon={MoreHorizontalIcon} strokeWidth={1.5} className="size-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-52 rounded-[1.25rem] p-1.5 shadow-elevation-2 ring-border"
        >
          <DropdownMenuItem
            className={menuItemClass}
            disabled={!canDuplicate}
            onClick={() => run(() => duplicateResume(id), () => toast(`Duplicated “${title}”`))}
          >
            <HugeiconsIcon icon={Copy01Icon} strokeWidth={1.5} />
            {canDuplicate ? "Duplicate" : "Duplicate (limit reached)"}
          </DropdownMenuItem>
          <DropdownMenuItem
            className={menuItemClass}
            onClick={() => {
              setRenameError("")
              // Open after the menu has closed and returned focus to its trigger.
              requestAnimationFrame(() => renameDialog.current?.showModal())
            }}
          >
            <HugeiconsIcon icon={PencilEdit01Icon} strokeWidth={1.5} />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem
            className={menuItemClass}
            onClick={() => window.open(`/dashboard/resumes/${id}/print`, "_blank", "noopener")}
          >
            <HugeiconsIcon icon={Download01Icon} strokeWidth={1.5} />
            Download PDF
          </DropdownMenuItem>
          <DropdownMenuSeparator className="mx-2 bg-border" />
          <DropdownMenuItem variant="destructive" className={menuItemClass} onClick={remove}>
            <HugeiconsIcon icon={Delete02Icon} strokeWidth={1.5} />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <dialog
        ref={renameDialog}
        aria-labelledby={`rename-${id}`}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-[1.25rem] bg-card p-6 text-card-foreground shadow-elevation-2 backdrop:bg-ink/50"
      >
        <form action={rename} className="flex flex-col gap-4">
          <h2 id={`rename-${id}`} className="font-heading text-lg font-semibold">
            Rename resume
          </h2>
          <Input
            name="title"
            defaultValue={title}
            maxLength={120}
            aria-label="Resume name"
            aria-invalid={renameError ? true : undefined}
            autoFocus
          />
          {renameError && <p className="-mt-2 text-sm text-destructive">{renameError}</p>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => renameDialog.current?.close()}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              Save
            </Button>
          </div>
        </form>
      </dialog>
    </>
  )
}
