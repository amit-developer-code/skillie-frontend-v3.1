// Template registry. To add a template, create `<id>.tsx` + `<id>.module.css`
// next to this file and add it to the list below. Size things in mm (the
// sheet is 210 × 297 mm) and use var(--accent) / var(--paper) for colours.

import type { ResumeTemplate } from "./shared"
import { sidebar } from "./sidebar"
import { timeline } from "./timeline"

export type { ResumeTemplate, TemplateProps } from "./shared"

export const TEMPLATES: readonly ResumeTemplate[] = [timeline, sidebar]

export function hasTemplate(id: string) {
  return TEMPLATES.some((t) => t.id === id)
}

/** The template with this id, or the first one when the id is unknown. */
export function getTemplate(id: string): ResumeTemplate {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]
}
