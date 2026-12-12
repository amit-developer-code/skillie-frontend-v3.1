"use client"

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react"

import { cn } from "@/lib/utils"

import styles from "./landing.module.css"
import {
  ResumeSheet,
  SAMPLE_DRAFT,
  type Draft,
  type TemplateId,
} from "./resume-sheet"

const STORAGE_KEY = "skillie-draft"

type BuilderContextValue = {
  openBuilder: (template?: TemplateId) => void
  openPrivacy: () => void
}

const BuilderContext = createContext<BuilderContextValue | null>(null)

function useBuilder() {
  const value = useContext(BuilderContext)
  if (!value) throw new Error("useBuilder must be used inside <BuilderProvider>")
  return value
}

// The draft lives only in this browser's localStorage, so it is read when the
// builder opens rather than during render (the server has no localStorage).
function readDraft(): Draft {
  try {
    return { ...SAMPLE_DRAFT, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") }
  } catch {
    return SAMPLE_DRAFT
  }
}

function closeOnBackdropClick(event: MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget
  if (event.target !== dialog) return
  const rect = dialog.getBoundingClientRect()
  const outside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  if (outside) dialog.close()
}

const fields: {
  name: keyof Draft
  label: string
  maxLength: number
  type?: string
  multiline?: boolean
}[] = [
  { name: "name", label: "Your name", maxLength: 60 },
  { name: "role", label: "Professional title", maxLength: 80 },
  { name: "email", label: "Email", maxLength: 100, type: "email" },
  { name: "summary", label: "Professional summary", maxLength: 600, multiline: true },
]

export function BuilderProvider({ children }: { children: ReactNode }) {
  const builderRef = useRef<HTMLDialogElement>(null)
  const privacyRef = useRef<HTMLDialogElement>(null)
  const [draft, setDraft] = useState<Draft>(SAMPLE_DRAFT)
  const [template, setTemplate] = useState<TemplateId>("essential")

  function openBuilder(next?: TemplateId) {
    if (next) setTemplate(next)
    setDraft(readDraft())
    builderRef.current?.showModal()
  }

  function updateField(name: keyof Draft, value: string) {
    const next = { ...draft, [name]: value }
    setDraft(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {}
  }

  function resetDraft() {
    setDraft(SAMPLE_DRAFT)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }

  return (
    <BuilderContext
      value={{ openBuilder, openPrivacy: () => privacyRef.current?.showModal() }}
    >
      {children}

      <dialog
        ref={builderRef}
        className={cn(styles.dialog, styles.builder)}
        aria-labelledby="builder-title"
        onClick={closeOnBackdropClick}
      >
        <div className={styles.dialogHead}>
          <h2 id="builder-title">Your next chapter starts here.</h2>
          <button
            type="button"
            className={styles.close}
            aria-label="Close editor"
            onClick={() => builderRef.current?.close()}
          >
            ×
          </button>
        </div>
        <div className={styles.editorGrid}>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              window.print()
            }}
          >
            {fields.map((field) => (
              <label key={field.name}>
                {field.label}
                {field.multiline ? (
                  <textarea
                    name={field.name}
                    maxLength={field.maxLength}
                    required
                    value={draft[field.name]}
                    onChange={(event) => updateField(field.name, event.target.value)}
                  />
                ) : (
                  <input
                    name={field.name}
                    type={field.type ?? "text"}
                    maxLength={field.maxLength}
                    required
                    value={draft[field.name]}
                    onChange={(event) => updateField(field.name, event.target.value)}
                  />
                )}
              </label>
            ))}
            <button className={styles.primary} type="submit">
              Print / Save PDF <span className={styles.arrow}>↗</span>
            </button>
            <p className={styles.editorNote}>
              Interactive preview · Experience and education are sample content.
              Your edits are saved only in this browser.
            </p>
            <button type="button" className={styles.reset} onClick={resetDraft}>
              Reset sample
            </button>
          </form>
          <ResumeSheet data={draft} template={template} />
        </div>
      </dialog>

      <dialog
        ref={privacyRef}
        className={cn(styles.dialog, styles.privacy)}
        aria-labelledby="privacy-title"
        onClick={closeOnBackdropClick}
      >
        <div className={styles.dialogHead}>
          <h2 id="privacy-title">Your draft stays with you.</h2>
          <button
            type="button"
            className={styles.close}
            aria-label="Close privacy information"
            onClick={() => privacyRef.current?.close()}
          >
            ×
          </button>
        </div>
        <p className={styles.privacyBody}>
          This preview saves your resume edits in this browser’s local storage.
          It does not send resume details to a server. Use “Reset sample” to
          remove your edits. Avoid entering sensitive information on a shared
          device.
        </p>
      </dialog>
    </BuilderContext>
  )
}

// Opens the builder preview, optionally switching to `template` first.
export function BuildButton({
  template,
  ...props
}: Omit<ComponentProps<"button">, "onClick" | "type"> & { template?: TemplateId }) {
  const { openBuilder } = useBuilder()
  return <button type="button" onClick={() => openBuilder(template)} {...props} />
}

export function PrivacyButton(props: Omit<ComponentProps<"button">, "onClick" | "type">) {
  const { openPrivacy } = useBuilder()
  return <button type="button" onClick={openPrivacy} {...props} />
}
