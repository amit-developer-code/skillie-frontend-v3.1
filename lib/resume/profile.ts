// A user's profile: the resume content they enter once (contact details,
// summary, experience, projects, education, skills). Every new resume made "from my
// profile" starts as a copy of it; after that the resume is independent, so
// it can be tailored without changing the profile.

import { DEFAULT_TEMPLATE, blank, normalize } from "./document"
import type { ResumeDocument, ResumeTheme } from "./types"

export type ProfileContent = Pick<ResumeDocument, "basics" | "work" | "projects" | "education" | "skills">

const isObj = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === "object" && !Array.isArray(v)

/**
 * Repair stored or submitted profile data. Also accepts the first stored
 * shape, which was only the flat contact fields (`{ firstName, lastName, … }`).
 * `email` falls back to the account email.
 */
export function normalizeProfile(raw: unknown, accountEmail = ""): ProfileContent {
  const value = isObj(raw) ? raw : {}
  const doc = normalize({
    basics: isObj(value.basics) ? value.basics : value,
    work: value.work ?? [],
    projects: value.projects ?? [],
    education: value.education ?? [],
    skills: value.skills ?? [],
  })
  if (!doc.basics.email.trim()) doc.basics.email = accountEmail
  return resumeToProfile(doc)
}

/** The profile as a complete resume document, e.g. to edit or preview it. */
export function profileToResume(
  profile: ProfileContent,
  options: { template?: string; theme?: ResumeTheme } = {}
): ResumeDocument {
  return {
    ...blank(),
    ...structuredClone(profile),
    template: options.template || DEFAULT_TEMPLATE,
    theme: options.theme ?? { accent: "", paper: "" },
  }
}

/** The profile parts of a resume document. */
export function resumeToProfile(doc: ResumeDocument): ProfileContent {
  return {
    basics: doc.basics,
    work: doc.work,
    projects: doc.projects,
    education: doc.education,
    skills: doc.skills,
  }
}

/** True when any string inside `value` is non-blank. */
export function hasText(value: unknown): boolean {
  if (typeof value === "string") return value.trim() !== ""
  if (Array.isArray(value)) return value.some(hasText)
  if (isObj(value)) return Object.values(value).some(hasText)
  return false
}

/** True when the profile has anything beyond the account email. */
export function hasProfileContent(profile: ProfileContent) {
  return hasText([
    { ...profile.basics, email: "" },
    profile.work,
    profile.projects,
    profile.education,
    profile.skills,
  ])
}
