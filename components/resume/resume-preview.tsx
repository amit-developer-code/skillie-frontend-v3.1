"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import { createPortal } from "react-dom"

import { cn } from "@/lib/utils"
import { fullName } from "@/lib/resume/format"
import type { ResumeDocument } from "@/lib/resume/types"

import { fitText } from "./fit-text"
import styles from "./resume-preview.module.css"
import { ResumeSheet } from "./resume-sheet"
import { getTemplate } from "./templates"

const MM = 96 / 25.4
const A4_HEIGHT = 297 * MM

const ZOOMS = [
  { value: "fit", label: "Fit" },
  { value: "0.5", label: "50%" },
  { value: "0.75", label: "75%" },
  { value: "1", label: "100%" },
  { value: "1.25", label: "125%" },
]

const subscribeNothing = () => () => {}

/**
 * Live A4 preview of a resume: scales the sheet to the available width (or a
 * chosen zoom), marks where page 2+ would start, and shrinks `data-fit` text.
 *
 * With `printable`, an unscaled copy is kept in <body> and `window.print()`
 * prints only that copy, at A4 with no margins — which is how the PDF is made.
 * Render at most one printable preview per page.
 */
export function ResumePreview({
  doc,
  printable = false,
  toolbar,
  className,
}: {
  doc: ResumeDocument
  printable?: boolean
  /** Extra controls shown on the left of the preview bar. */
  toolbar?: ReactNode
  className?: string
}) {
  const stageRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const scalerRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLElement>(null)
  const printRef = useRef<HTMLElement>(null)
  const [zoom, setZoom] = useState("fit")
  const [pages, setPages] = useState(1)
  // The print copy is portalled into <body>, which only exists in the browser.
  const isClient = useSyncExternalStore(subscribeNothing, () => true, () => false)

  // Re-fit one-line text whenever the content changes.
  useLayoutEffect(() => {
    fitText(sheetRef.current)
    fitText(printRef.current)
  }, [doc, isClient])

  // ...and once web fonts arrive, since fitting measures real glyphs.
  useEffect(() => {
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (cancelled) return
      fitText(sheetRef.current)
      fitText(printRef.current)
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Scale the sheet to the stage and count pages. Runs whenever the stage or
  // the sheet changes size; the styles are set directly to avoid re-renders.
  useEffect(() => {
    const stage = stageRef.current
    const box = boxRef.current
    const scaler = scalerRef.current
    const sheet = sheetRef.current
    if (!stage || !box || !scaler || !sheet) return

    const measure = () => {
      // A preview that was hidden (display: none) couldn't fit its text yet.
      fitText(sheet)
      const width = sheet.offsetWidth
      const height = sheet.offsetHeight
      const available = stage.clientWidth - parseFloat(getComputedStyle(stage).paddingLeft) * 2
      const scale =
        zoom === "fit" ? Math.min(1.15, Math.max(0.25, available / width)) : Number(zoom)
      scaler.style.transform = `scale(${scale})`
      box.style.width = `${width * scale}px`
      box.style.height = `${height * scale}px`
      box.dataset.ready = ""
      setPages(Math.max(1, Math.ceil((height - 2) / A4_HEIGHT)))
    }

    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    observer.observe(sheet)
    return () => observer.disconnect()
  }, [zoom])

  // While printing: the paper colour fills any page the sheet doesn't, and
  // the document title becomes the browser's suggested PDF file name.
  useEffect(() => {
    if (!printable) return
    const root = document.documentElement
    root.style.setProperty("--print-paper", doc.theme.paper || getTemplate(doc.template).theme.paper)

    let appTitle = ""
    const before = () => {
      appTitle = document.title
      const name = fullName(doc)
      document.title = name ? `${name} - Resume` : "Resume"
      fitText(printRef.current)
    }
    const after = () => {
      if (appTitle) document.title = appTitle
    }
    window.addEventListener("beforeprint", before)
    window.addEventListener("afterprint", after)
    return () => {
      window.removeEventListener("beforeprint", before)
      window.removeEventListener("afterprint", after)
      root.style.removeProperty("--print-paper")
    }
  }, [printable, doc])

  return (
    // min-w-0: the scaled sheet has a fixed pixel width, which must never stop
    // the preview from shrinking (it would keep the old scale forever).
    <section aria-label="Resume preview" className={cn("flex min-h-0 min-w-0 flex-col", className)}>
      <div className="flex h-12 shrink-0 items-center justify-between gap-4 px-4 text-sm">
        <div className="flex min-w-0 items-center gap-3">
          {toolbar}
          <span
            className={cn(
              "truncate text-muted-foreground",
              pages > 1 && "font-medium text-destructive"
            )}
          >
            {pages === 1 ? "A4 · 1 page" : `A4 · ${pages} pages — content runs past one page`}
          </span>
        </div>
        <label className="flex shrink-0 items-center gap-2 text-muted-foreground">
          <span className="max-sm:sr-only">Zoom</span>
          <select
            value={zoom}
            onChange={(event) => setZoom(event.target.value)}
            className="h-8 rounded-full border border-input bg-card px-3 text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25"
          >
            {ZOOMS.map((z) => (
              <option key={z.value} value={z.value}>
                {z.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div
        ref={stageRef}
        className="min-h-0 flex-1 overflow-auto px-6 pt-2 pb-10 [scrollbar-gutter:stable]"
      >
        <div ref={boxRef} className={styles.scaleBox}>
          <div ref={scalerRef} className="absolute top-0 left-0 origin-top-left">
            <ResumeSheet ref={sheetRef} doc={doc} className="shadow-elevation-2" />
            {Array.from({ length: pages - 1 }, (_, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-destructive/60"
                style={{ top: (i + 1) * A4_HEIGHT }}
              >
                <span className="absolute top-1 right-2 rounded-full bg-destructive px-2 py-0.5 text-xs font-medium text-white">
                  Page {i + 2}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {printable &&
        isClient &&
        createPortal(
          <div className={styles.printRoot} aria-hidden="true">
            <ResumeSheet ref={printRef} doc={doc} />
          </div>,
          document.body
        )}
    </section>
  )
}
