import type { CSSProperties, Ref } from "react"

import { cn } from "@/lib/utils"
import type { ResumeDocument } from "@/lib/resume/types"

import { resumeBody, resumeDisplay } from "./fonts"
import styles from "./resume-sheet.module.css"
import { getTemplate } from "./templates"

/**
 * One resume rendered with its template at true A4 size (210mm wide).
 * Works in Server and Client Components. Scale it with a CSS transform; the
 * client-side `fitText()` shrinks the `data-fit` lines to their box.
 */
export function ResumeSheet({
  doc,
  template = doc.template,
  links = true,
  className,
  ref,
}: {
  doc: ResumeDocument
  /** Render with this template instead of `doc.template`, e.g. for previews in a picker. */
  template?: string
  /** Contact details as links (email, website…). Turn off when the sheet sits inside a link or button. */
  links?: boolean
  className?: string
  ref?: Ref<HTMLElement>
}) {
  const tpl = getTemplate(template)
  const style = {
    "--accent": doc.theme.accent || tpl.theme.accent,
    "--paper": doc.theme.paper || tpl.theme.paper,
  } as CSSProperties

  return (
    <article
      ref={ref}
      data-template={tpl.id}
      className={cn(styles.sheet, resumeBody.variable, resumeDisplay.variable, tpl.className, className)}
      style={style}
    >
      <tpl.Component doc={doc} links={links} />
    </article>
  )
}
