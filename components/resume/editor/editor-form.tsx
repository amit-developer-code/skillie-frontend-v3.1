"use client"

import {
  createContext,
  useContext,
  useDeferredValue,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowDown01Icon,
  ArrowUp01Icon,
  Cancel01Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { getIn } from "@/lib/resume/path"
import type { ListPath, ResumeDocument } from "@/lib/resume/types"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { ResumeThumbnail } from "../resume-thumbnail"
import { TEMPLATES, getTemplate } from "../templates"
import type { EditorAction } from "./use-resume-editor"

type EditorContextValue = { doc: ResumeDocument; dispatch: Dispatch<EditorAction> }

const EditorContext = createContext<EditorContextValue | null>(null)

function useEditor() {
  const value = useContext(EditorContext)
  if (!value) throw new Error("useEditor must be used inside <EditorForm>")
  return value
}

// Field widths follow the width of the form, not the screen (container
// queries), so the same form works in the editor's narrow column and on the
// full-width profile page: one column when narrow, a 6-column grid from @sm
// (`span`), and a 12-column grid from @3xl (`wide`, default 2 × span).
const SPAN = {
  2: "@sm:col-span-2",
  3: "@sm:col-span-3",
  4: "@sm:col-span-4",
  6: "@sm:col-span-6",
} as const

const WIDE = {
  2: "@3xl:col-span-2",
  3: "@3xl:col-span-3",
  4: "@3xl:col-span-4",
  5: "@3xl:col-span-5",
  6: "@3xl:col-span-6",
  8: "@3xl:col-span-8",
  12: "@3xl:col-span-12",
} as const

type Span = keyof typeof SPAN
type Wide = keyof typeof WIDE

function spanClass(span: Span, wide?: Wide) {
  return cn(SPAN[span], WIDE[wide ?? ((span * 2) as Wide)])
}

type FieldSpec = {
  key: string
  label: string
  /** "lines": a string[] edited as one item per line. */
  type?: "text" | "textarea" | "lines" | "checkbox"
  placeholder?: string
  hint?: string
  rows?: number
  span?: Span
  wide?: Wide
  disabledWhen?: (item: Record<string, unknown>) => boolean
}

// The repeating sections, keyed by their path in the document.
const LISTS: Record<
  ListPath,
  {
    addLabel: string
    fallbackTitle: string
    itemTitle: (item: Record<string, unknown>) => string
    fields: FieldSpec[]
  }
> = {
  "basics.profiles": {
    addLabel: "Add profile or link",
    fallbackTitle: "New profile",
    itemTitle: (it) => String(it.network ?? ""),
    fields: [
      { key: "network", label: "Network", span: 2, wide: 3, placeholder: "LinkedIn" },
      { key: "username", label: "Username", span: 4, wide: 4, placeholder: "stevewarner" },
      { key: "url", label: "URL", wide: 5, placeholder: "linkedin.com/in/stevewarner" },
    ],
  },
  work: {
    addLabel: "Add experience",
    fallbackTitle: "New position",
    itemTitle: (it) => [it.position, it.company].filter(Boolean).join(" · "),
    fields: [
      { key: "position", label: "Job title", wide: 4, placeholder: "Lead UX Designer" },
      { key: "company", label: "Company", span: 4, wide: 4, placeholder: "Name of company" },
      { key: "location", label: "Location", span: 2, wide: 4, placeholder: "City" },
      { key: "startDate", label: "Start", span: 3, wide: 3, placeholder: "2020 or 2020-03" },
      { key: "endDate", label: "End", span: 3, wide: 3, placeholder: "2023 or 2023-08", disabledWhen: (it) => it.current === true },
      { key: "current", label: "I currently work here", type: "checkbox", wide: 6 },
      { key: "summary", label: "Description", type: "textarea", rows: 5, wide: 6, hint: "Leave a blank line between paragraphs." },
      { key: "highlights", label: "Highlights", type: "lines", rows: 5, wide: 6, hint: "Optional. One bullet point per line." },
    ],
  },
  projects: {
    addLabel: "Add project",
    fallbackTitle: "New project",
    itemTitle: (it) => String(it.name ?? ""),
    fields: [
      { key: "name", label: "Project name", wide: 4, placeholder: "Booking app" },
      { key: "url", label: "Link", wide: 4, placeholder: "example.com or github.com/you/app" },
      { key: "startDate", label: "Start", span: 3, wide: 2, placeholder: "2024 or 2024-03" },
      { key: "endDate", label: "End", span: 3, wide: 2, placeholder: "2024 or 2024-08" },
      { key: "description", label: "Description", type: "textarea", rows: 5, wide: 6, hint: "Leave a blank line between paragraphs." },
      { key: "highlights", label: "Highlights", type: "lines", rows: 5, wide: 6, hint: "Optional. One bullet point per line." },
      { key: "keywords", label: "Technologies", type: "lines", rows: 3, wide: 12, hint: "Optional. One per line, e.g. Next.js." },
    ],
  },
  skills: {
    addLabel: "Add skill group",
    fallbackTitle: "New skill group",
    itemTitle: (it) => String(it.name ?? ""),
    fields: [
      { key: "name", label: "Group heading", wide: 4, placeholder: "Professional" },
      { key: "keywords", label: "Skills", type: "lines", rows: 6, wide: 8, hint: "One skill per line." },
    ],
  },
  education: {
    addLabel: "Add education",
    fallbackTitle: "New education",
    itemTitle: (it) => String(it.studyType ?? ""),
    fields: [
      { key: "studyType", label: "Degree", wide: 3, placeholder: "Master of Design" },
      { key: "institution", label: "School or university", wide: 3, placeholder: "University" },
      { key: "area", label: "Major or subject", span: 4, wide: 3, placeholder: "Interaction Design" },
      { key: "score", label: "Grade", span: 2, wide: 3, placeholder: "GPA 3.8" },
      { key: "startDate", label: "Start", span: 3, wide: 3, placeholder: "2016" },
      { key: "endDate", label: "End", span: 3, wide: 3, placeholder: "2020" },
    ],
  },
}

const ACCENTS = ["#1b1b1b", "#25313f", "#1f4e46", "#6b2737", "#7a5c2e", "#3d348b"]
const PAPERS = [
  { value: "#f0f0ef", name: "Light grey" },
  { value: "#ffffff", name: "White" },
  { value: "#f6f2ea", name: "Cream" },
]

/** True when any string inside `value` is non-blank. */
function hasContent(value: unknown): boolean {
  if (typeof value === "string") return value.trim() !== ""
  if (Array.isArray(value)) return value.some(hasContent)
  if (value && typeof value === "object") return Object.values(value).some(hasContent)
  return false
}

function FormField({
  path,
  label,
  type = "text",
  placeholder,
  hint,
  rows = 3,
  span = 6,
  wide,
  disabled = false,
  autoFocus = false,
}: Omit<FieldSpec, "key" | "disabledWhen"> & { path: string; disabled?: boolean; autoFocus?: boolean }) {
  const { doc, dispatch } = useEditor()
  const value = getIn(doc, path)
  const id = `field-${path.replaceAll(".", "-")}`
  const set = (next: unknown) => dispatch({ type: "set", path, value: next })

  if (type === "checkbox") {
    return (
      // In a wide row it sits next to inputs, so line it up with their boxes.
      <label
        className={cn(
          spanClass(span, wide),
          "flex w-fit cursor-pointer items-center gap-2.5 text-sm @3xl:h-11 @3xl:self-end"
        )}
      >
        <input
          id={id}
          type="checkbox"
          checked={value === true}
          onChange={(event) => set(event.target.checked)}
          className="size-4 accent-primary"
        />
        {label}
      </label>
    )
  }

  return (
    <Field className={spanClass(span, wide)} data-disabled={disabled || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {type === "text" ? (
        <Input
          id={id}
          value={String(value ?? "")}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          autoComplete="off"
          onChange={(event) => set(event.target.value)}
        />
      ) : (
        <Textarea
          id={id}
          rows={rows}
          placeholder={placeholder}
          // Lines are kept exactly as typed (blank lines included) so the
          // cursor never jumps; empty entries are dropped when saving.
          value={type === "lines" ? ((value as string[] | undefined) ?? []).join("\n") : String(value ?? "")}
          onChange={(event) =>
            set(type === "lines" ? event.target.value.split("\n") : event.target.value)
          }
        />
      )}
      {hint && <FieldDescription className="text-xs">{hint}</FieldDescription>}
    </Field>
  )
}

function FieldGrid({ children }: { children: ReactNode }) {
  // The wrapper is the container the field widths are measured against.
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-x-3 gap-y-4 @sm:grid-cols-6 @3xl:grid-cols-12">{children}</div>
    </div>
  )
}

function Panel({
  title,
  count,
  defaultOpen = false,
  children,
}: {
  title: string
  count?: number
  defaultOpen?: boolean
  children: ReactNode
}) {
  return (
    <details open={defaultOpen} className="group rounded-[1.25rem] bg-card ring-1 ring-border">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[1.25rem] px-5 py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2 font-medium">
          {title}
          {count !== undefined && (
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
              {count}
            </span>
          )}
        </span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          strokeWidth={1.5}
          className="size-4 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
        />
      </summary>
      <div className="flex flex-col gap-4 px-5 pb-5">{children}</div>
    </details>
  )
}

function ListEditor({ list }: { list: ListPath }) {
  const { doc, dispatch } = useEditor()
  const [addedIndex, setAddedIndex] = useState<number | null>(null)
  const config = LISTS[list]
  const items = getIn(doc, list) as Record<string, unknown>[]

  function remove(index: number) {
    if (hasContent(items[index]) && !window.confirm("Remove this entry?")) return
    dispatch({ type: "remove", list, index })
  }

  return (
    <div className="flex flex-col gap-3">
      {items.length === 0 && <p className="text-sm text-muted-foreground">Nothing here yet.</p>}
      {items.map((item, index) => {
        const title = config.itemTitle(item).trim()
        return (
          <div key={index} className="rounded-2xl bg-background p-4 ring-1 ring-border">
            <div className="mb-3 flex items-center gap-1">
              <span
                className={cn(
                  "min-w-0 flex-1 truncate text-sm font-semibold",
                  !title && "font-normal text-muted-foreground"
                )}
              >
                {title || config.fallbackTitle}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Move up"
                disabled={index === 0}
                onClick={() => dispatch({ type: "move", list, from: index, to: index - 1 })}
              >
                <HugeiconsIcon icon={ArrowUp01Icon} strokeWidth={1.5} />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Move down"
                disabled={index === items.length - 1}
                onClick={() => dispatch({ type: "move", list, from: index, to: index + 1 })}
              >
                <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={1.5} />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Remove"
                className="text-destructive hover:bg-destructive/10"
                onClick={() => remove(index)}
              >
                <HugeiconsIcon icon={Cancel01Icon} strokeWidth={1.5} />
              </Button>
            </div>
            <FieldGrid>
              {config.fields.map(({ key, disabledWhen, ...field }, fieldIndex) => (
                <FormField
                  key={key}
                  {...field}
                  path={`${list}.${index}.${key}`}
                  disabled={disabledWhen?.(item)}
                  autoFocus={index === addedIndex && fieldIndex === 0}
                />
              ))}
            </FieldGrid>
          </div>
        )
      })}
      <Button
        variant="soft"
        size="sm"
        className="self-start"
        onClick={() => {
          setAddedIndex(items.length)
          dispatch({ type: "add", list })
        }}
      >
        <HugeiconsIcon icon={PlusSignIcon} strokeWidth={1.5} data-icon="inline-start" />
        {config.addLabel}
      </Button>
    </div>
  )
}

function TemplatePicker() {
  const { doc, dispatch } = useEditor()
  // Thumbnails are two extra full renders; let them lag behind typing.
  const thumbnailDoc = useDeferredValue(doc)

  return (
    <div role="radiogroup" aria-label="Template" className="grid grid-cols-2 gap-3">
      {TEMPLATES.map((tpl) => {
        const active = tpl.id === doc.template
        return (
          <button
            key={tpl.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => dispatch({ type: "set", path: "template", value: tpl.id })}
            className={cn(
              "flex flex-col overflow-hidden rounded-2xl bg-background text-left ring-1 ring-border transition-shadow duration-150 ease-out outline-none hover:shadow-elevation-1 focus-visible:ring-2 focus-visible:ring-ring",
              active && "ring-2 ring-primary"
            )}
          >
            <span className="flex h-28 justify-center overflow-hidden bg-muted px-3 pt-3">
              <ResumeThumbnail doc={thumbnailDoc} template={tpl.id} scale={0.16} className="shadow-elevation-1" />
            </span>
            <span className="px-3 py-2 text-sm font-medium">{tpl.name}</span>
          </button>
        )
      })}
    </div>
  )
}

// Photos are shrunk and stored inline as a JPEG data URL, so the resume stays one document.
function downscaleImage(file: File, maxSize: number) {
  return new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const ratio = Math.min(1, maxSize / Math.max(img.width, img.height))
      const canvas = document.createElement("canvas")
      canvas.width = Math.round(img.width * ratio)
      canvas.height = Math.round(img.height * ratio)
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL("image/jpeg", 0.85))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("bad image"))
    }
    img.src = url
  })
}

function PhotoField() {
  const { doc, dispatch } = useEditor()
  const input = useRef<HTMLInputElement>(null)
  const image = doc.basics.image

  async function pick(file: File | undefined) {
    if (!file) return
    try {
      dispatch({ type: "set", path: "basics.image", value: await downscaleImage(file, 480) })
    } catch {
      window.alert("That image could not be read. Please try a JPG or PNG file.")
    }
  }

  return (
    <div className={cn(spanClass(6), "flex flex-col gap-2")}>
      <span className="text-xs/relaxed font-medium">
        Photo <span className="font-normal text-muted-foreground">(shown by templates that have one)</span>
      </span>
      <div className="flex items-center gap-3">
        <span className="flex size-14 items-center justify-center overflow-hidden rounded-full bg-muted text-[10px] text-muted-foreground ring-1 ring-border">
          {/* eslint-disable-next-line @next/next/no-img-element -- a local data URL */}
          {image ? <img src={image} alt="" className="size-full object-cover" /> : "No photo"}
        </span>
        <Button variant="outline" size="sm" onClick={() => input.current?.click()}>
          {image ? "Change" : "Upload"}
        </Button>
        {image && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch({ type: "set", path: "basics.image", value: "" })}
          >
            Remove
          </Button>
        )}
        <input
          ref={input}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            void pick(event.target.files?.[0])
            event.target.value = ""
          }}
        />
      </div>
    </div>
  )
}

function SwatchRow({
  path,
  options,
  fallback,
}: {
  path: "theme.accent" | "theme.paper"
  options: { value: string; name: string }[]
  fallback: string
}) {
  const { doc, dispatch } = useEditor()
  const value = getIn(doc, path) as string
  const set = (next: string) => dispatch({ type: "set", path, value: next })

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {[{ value: "", name: "Template default" }, ...options].map((swatch) => (
        <button
          key={swatch.value || "default"}
          type="button"
          title={swatch.name}
          aria-label={swatch.name}
          aria-pressed={value === swatch.value}
          onClick={() => set(swatch.value)}
          className={cn(
            "flex size-8 items-center justify-center rounded-full ring-1 ring-black/15 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
            value === swatch.value && "outline-2 outline-primary"
          )}
          style={{ background: swatch.value || fallback }}
        >
          {!swatch.value && (
            <span className="text-[11px] font-bold text-white mix-blend-difference">A</span>
          )}
        </button>
      ))}
      <input
        type="color"
        aria-label="Custom colour"
        title="Custom colour"
        value={value || fallback}
        onChange={(event) => set(event.target.value)}
        className="h-8 w-10 cursor-pointer rounded-lg border border-input bg-card p-0.5"
      />
    </div>
  )
}

function Subhead({ children }: { children: ReactNode }) {
  return <div className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{children}</div>
}

/**
 * Every editable part of a resume, in collapsible panels. The "profile"
 * variant edits only the content (no template, name or design).
 */
export function EditorForm({
  doc,
  dispatch,
  variant = "resume",
}: {
  doc: ResumeDocument
  dispatch: Dispatch<EditorAction>
  variant?: "resume" | "profile"
}) {
  const template = getTemplate(doc.template)
  const isResume = variant === "resume"

  return (
    <EditorContext value={{ doc, dispatch }}>
      <div className="flex flex-col gap-3">
        {isResume && (
          <Panel title="Template" defaultOpen>
            <TemplatePicker />
            <FieldGrid>
              <FormField
                path="meta.title"
                label="Resume name"
                placeholder="e.g. UX Design Resume"
                hint="Helps you tell your resumes apart. Not printed."
              />
            </FieldGrid>
          </Panel>
        )}

        <Panel title="Personal details" defaultOpen>
          <FieldGrid>
            <FormField path="basics.firstName" label="First name" span={3} wide={4} placeholder="Steve" />
            <FormField path="basics.lastName" label="Last name" span={3} wide={4} placeholder="Warner" />
            <FormField path="basics.label" label="Job title" wide={4} placeholder="Lead UX Designer" />
            <PhotoField />
          </FieldGrid>
        </Panel>

        <Panel title="Contact" defaultOpen={!isResume}>
          <FieldGrid>
            <FormField path="basics.email" label="Email" span={3} wide={4} placeholder="you@example.com" />
            <FormField path="basics.phone" label="Phone" span={3} wide={4} placeholder="+01 234 567 8900" />
            <FormField path="basics.url" label="Website" wide={4} placeholder="yourname.com" />
            <FormField path="basics.location.address" label="Street address" wide={4} placeholder="01, Street Park avenue" />
            <FormField path="basics.location.city" label="City" span={3} wide={2} />
            <FormField path="basics.location.region" label="State or region" span={3} wide={2} />
            <FormField path="basics.location.postalCode" label="Postal code" span={3} wide={2} />
            <FormField path="basics.location.country" label="Country" span={3} wide={2} />
          </FieldGrid>
          <Subhead>Online profiles</Subhead>
          <ListEditor list="basics.profiles" />
        </Panel>

        <Panel title="Profile" defaultOpen={!isResume}>
          <FieldGrid>
            <FormField
              path="basics.summary"
              label="Summary"
              type="textarea"
              rows={6}
              placeholder="A short paragraph about you…"
              hint="Leave a blank line between paragraphs. Lines starting with “- ” become bullets."
            />
          </FieldGrid>
        </Panel>

        <Panel title="Experience" count={doc.work.length} defaultOpen={!isResume}>
          <ListEditor list="work" />
        </Panel>

        <Panel title="Projects" count={doc.projects.length}>
          <ListEditor list="projects" />
        </Panel>

        <Panel title="Skills" count={doc.skills.length}>
          <ListEditor list="skills" />
        </Panel>

        <Panel title="Education" count={doc.education.length}>
          <ListEditor list="education" />
        </Panel>

        {isResume && (
          <Panel title="Design">
            <Subhead>Accent colour</Subhead>
            <SwatchRow
              path="theme.accent"
              options={ACCENTS.map((value) => ({ value, name: value }))}
              fallback={template.theme.accent}
            />
            <Subhead>Paper</Subhead>
            <SwatchRow path="theme.paper" options={PAPERS} fallback={template.theme.paper} />
            <Subhead>Section headings</Subhead>
            <FieldGrid>
              <FormField path="sectionTitles.summary" label="Profile" span={3} wide={3} />
              <FormField path="sectionTitles.work" label="Experience" span={3} wide={3} />
              <FormField path="sectionTitles.projects" label="Projects" span={3} wide={3} />
              <FormField path="sectionTitles.skills" label="Skills" span={3} wide={3} />
              <FormField path="sectionTitles.education" label="Education" span={3} wide={3} />
            </FieldGrid>
          </Panel>
        )}
      </div>
    </EditorContext>
  )
}
