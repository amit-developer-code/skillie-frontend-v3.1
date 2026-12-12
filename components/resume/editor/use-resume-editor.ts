"use client"

import { useCallback, useEffect, useReducer, useRef, useState } from "react"

import type { SaveActionResult } from "@/lib/api/types"
import { blankItem } from "@/lib/resume/document"
import { getIn, setIn } from "@/lib/resume/path"
import type { ListPath, ResumeDocument } from "@/lib/resume/types"

export type EditorAction =
  | { type: "set"; path: string; value: unknown }
  | { type: "add"; list: ListPath }
  | { type: "remove"; list: ListPath; index: number }
  | { type: "move"; list: ListPath; from: number; to: number }
  /** Replace the content (e.g. an imported file); the resume's own meta is kept. */
  | { type: "replace"; document: ResumeDocument }

function reducer(doc: ResumeDocument, action: EditorAction): ResumeDocument {
  switch (action.type) {
    case "set":
      return setIn(doc, action.path, action.value)
    case "add":
      return setIn(doc, action.list, [...(getIn(doc, action.list) as unknown[]), blankItem[action.list]()])
    case "remove":
      return setIn(doc, action.list, (getIn(doc, action.list) as unknown[]).filter((_, i) => i !== action.index))
    case "move": {
      const items = [...(getIn(doc, action.list) as unknown[])]
      if (action.to < 0 || action.to >= items.length) return doc
      ;[items[action.from], items[action.to]] = [items[action.to], items[action.from]]
      return setIn(doc, action.list, items)
    }
    case "replace":
      return { ...action.document, meta: doc.meta }
  }
}

export type SaveStatus =
  | { state: "saved" }
  | { state: "saving" }
  /** Changed elsewhere (another tab, a rename); autosave stops until the page is reloaded. */
  | { state: "conflict" }
  | { state: "error"; message: string }

/** Sends one save. `version` is the version the document is based on. */
export type SaveFunction = (doc: ResumeDocument, version: number) => Promise<SaveActionResult>

const AUTOSAVE_DELAY_MS = 800

/**
 * A resume document being edited, plus autosave through `save`. Saves run one
 * at a time; edits made during a save are sent right after it. Each save
 * carries the version it is based on, so a resume changed elsewhere is never
 * overwritten.
 */
export function useResumeEditor({
  initialDocument,
  initialVersion,
  save,
}: {
  initialDocument: ResumeDocument
  initialVersion: number
  save: SaveFunction
}) {
  const [doc, dispatch] = useReducer(reducer, initialDocument)
  const [savedDoc, setSavedDoc] = useState(initialDocument)
  const [problem, setProblem] = useState<
    { state: "conflict" } | { state: "error"; message: string } | null
  >(null)

  const saveRef = useRef(save)
  const version = useRef(initialVersion)
  const lastSaved = useRef(initialDocument)
  const latest = useRef(initialDocument)
  const queued = useRef<ResumeDocument | null>(null)
  const running = useRef<Promise<void> | null>(null)
  const stopped = useRef(false)

  useEffect(() => {
    saveRef.current = save
    latest.current = doc
  })

  const sendQueued = useCallback(async () => {
    while (queued.current && !stopped.current) {
      const sending = queued.current
      queued.current = null
      if (sending === lastSaved.current) continue
      try {
        const result = await saveRef.current(sending, version.current)
        if (result.ok) {
          version.current = result.version
          lastSaved.current = sending
          setSavedDoc(sending)
          setProblem(null)
        } else if (result.reason === "conflict") {
          stopped.current = true
          setProblem({ state: "conflict" })
        } else if (result.reason === "not_found") {
          stopped.current = true
          setProblem({ state: "error", message: "This resume was deleted, so changes can't be saved." })
        } else {
          setProblem({ state: "error", message: result.error ?? "Couldn't save your changes." })
        }
      } catch {
        setProblem({
          state: "error",
          message: "Couldn't reach the server. Your changes are kept on this page.",
        })
      }
    }
  }, [])

  /** Queue `next` and resolve once every queued save has finished. */
  const flush = useCallback(
    (next: ResumeDocument) => {
      queued.current = next
      running.current ??= sendQueued().finally(() => {
        running.current = null
      })
      return running.current
    },
    [sendQueued]
  )

  const blocked = problem?.state === "conflict"
  useEffect(() => {
    if (doc === savedDoc || blocked) return
    const timer = setTimeout(() => void flush(doc), AUTOSAVE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [doc, savedDoc, blocked, flush])

  // Leaving with unsaved edits: warn on tab close, and send them when the
  // editor unmounts (navigating elsewhere in the app).
  const dirty = doc !== savedDoc
  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [dirty])

  useEffect(
    () => () => {
      if (latest.current !== lastSaved.current && !stopped.current) {
        void saveRef.current(latest.current, version.current)
      }
    },
    []
  )

  const status: SaveStatus = problem ?? (dirty ? { state: "saving" } : { state: "saved" })
  const retry = useCallback(() => void flush(latest.current), [flush])

  return { doc, dispatch, status, retry }
}
