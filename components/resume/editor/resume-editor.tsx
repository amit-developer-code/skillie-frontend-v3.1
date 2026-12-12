"use client"

import { useDeferredValue, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Download01Icon,
  FileExportIcon,
  FileImportIcon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons"

import { saveResume } from "@/lib/api/resumes"
import { cn } from "@/lib/utils"
import { normalize } from "@/lib/resume/document"
import { fileSlug } from "@/lib/resume/format"
import type { ResumeDocument } from "@/lib/resume/types"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

import { ResumePreview } from "../resume-preview"
import { EditorForm } from "./editor-form"
import { SaveIndicator } from "./save-indicator"
import { useResumeEditor } from "./use-resume-editor"

const menuItemClass = "h-10 gap-3 rounded-lg px-3 text-sm [&_svg:not([class*='size-'])]:size-4"

function downloadJson(doc: ResumeDocument) {
  const blob = new Blob([JSON.stringify(doc, null, 2)], { type: "application/json" })
  const link = document.createElement("a")
  link.href = URL.createObjectURL(blob)
  link.download = `${fileSlug(doc)}-resume.json`
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

/** The resume editor: form on the left, live A4 preview on the right, autosaved. */
export function ResumeEditor({
  id,
  initialDocument,
  initialVersion,
}: {
  id: string
  initialDocument: ResumeDocument
  initialVersion: number
}) {
  const router = useRouter()
  const { doc, dispatch, status, retry } = useResumeEditor({
    initialDocument,
    initialVersion,
    save: (next, version) => saveResume(id, next, version),
  })
  const previewDoc = useDeferredValue(doc)
  const [view, setView] = useState<"edit" | "preview">("edit")
  const importInput = useRef<HTMLInputElement>(null)
  const title = doc.meta.title.trim() || "Untitled resume"

  async function importFile(file: File | undefined) {
    if (!file) return
    try {
      const imported = normalize(JSON.parse(await file.text()))
      if (!window.confirm("Replace this resume's content with the imported file?")) return
      dispatch({ type: "replace", document: imported })
    } catch {
      window.alert("That file could not be read. Please choose a resume .json file.")
    }
  }

  return (
    <div className="flex h-svh min-h-0 flex-col">
      <header className="flex h-16 shrink-0 items-center gap-2 px-4 md:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 data-vertical:h-4 data-vertical:self-auto" />
        <Breadcrumb className="min-w-0">
          <BreadcrumbList className="flex-nowrap">
            <BreadcrumbItem className="max-sm:hidden">
              <BreadcrumbLink render={<Link href="/dashboard" />}>Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="max-sm:hidden" />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate text-base font-medium">{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="ml-2 min-w-0 max-md:hidden">
          <SaveIndicator status={status} onRetry={retry} />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon-sm" aria-label="More actions" />}
            >
              <HugeiconsIcon icon={MoreHorizontalIcon} strokeWidth={1.5} className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 rounded-[1.25rem] p-1.5 shadow-elevation-2 ring-border">
              <DropdownMenuItem className={menuItemClass} onClick={() => downloadJson(doc)}>
                <HugeiconsIcon icon={FileExportIcon} strokeWidth={1.5} />
                Export as JSON
              </DropdownMenuItem>
              <DropdownMenuItem className={menuItemClass} onClick={() => importInput.current?.click()}>
                <HugeiconsIcon icon={FileImportIcon} strokeWidth={1.5} />
                Import from JSON
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" onClick={() => window.print()}>
            <HugeiconsIcon icon={Download01Icon} strokeWidth={1.5} data-icon="inline-start" />
            Download PDF
          </Button>
          <input
            ref={importInput}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(event) => {
              void importFile(event.target.files?.[0])
              event.target.value = ""
            }}
          />
        </div>
      </header>

      {status.state === "conflict" && (
        <div
          role="alert"
          className="mx-4 mb-3 flex flex-wrap items-center gap-3 rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive md:mx-6"
        >
          <span className="min-w-0 flex-1">
            This resume was changed somewhere else, so your latest edits weren&apos;t saved. Reload to get
            the newest version, or download your copy first.
          </span>
          <Button variant="outline" size="sm" onClick={() => downloadJson(doc)}>
            Download my copy
          </Button>
          <Button size="sm" onClick={() => router.refresh()}>
            Reload
          </Button>
        </div>
      )}

      <div role="tablist" aria-label="View" className="mx-4 mb-3 grid grid-cols-2 gap-1 rounded-full bg-secondary p-1 md:mx-6 lg:hidden">
        {(["edit", "preview"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={view === tab}
            onClick={() => setView(tab)}
            className={cn(
              "h-9 rounded-full text-sm font-medium text-secondary-foreground capitalize",
              view === tab && "bg-card shadow-elevation-1"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] gap-4 px-4 pb-4 md:px-6 md:pb-6 lg:grid-cols-[minmax(360px,520px)_minmax(0,1fr)]">
        <div className={cn("min-h-0 overflow-y-auto pb-6 [scrollbar-gutter:stable]", view === "preview" && "max-lg:hidden")}>
          <div className="mb-3 md:hidden">
            <SaveIndicator status={status} onRetry={retry} />
          </div>
          <EditorForm doc={doc} dispatch={dispatch} />
        </div>
        <ResumePreview
          doc={previewDoc}
          printable
          className={cn("rounded-[1.25rem] bg-card ring-1 ring-border", view === "edit" && "max-lg:hidden")}
        />
      </div>
    </div>
  )
}
