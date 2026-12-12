// Shapes of the backend's JSON responses (see the backend's controllers).
// Dates arrive as ISO strings.

import type { ProfileContent } from "@/lib/resume/profile"
import type { ResumeDocument, ResumeTheme } from "@/lib/resume/types"

export type SessionUser = {
  /** users._id in MongoDB, as hex. */
  id: string
  name: string
  email: string
  avatar?: string
}

export type User = SessionUser

export type ResumeStatus = "draft" | "published"

export type ResumeSummary = {
  id: string
  title: string
  template: string
  status: ResumeStatus
  /** ISO date. */
  updatedAt: string
  publishedSlug: string | null
  /** The full document, e.g. for thumbnails. */
  document: ResumeDocument
}

export type ResumeDetail = ResumeSummary & {
  /** Send it back with the next save. */
  version: number
}

export type ResumeUsage = { used: number; limit: number; canCreate: boolean }

export type UserProfile = {
  profile: ProfileContent
  defaultTemplate: string
  theme: ResumeTheme
}

/** What the editor's autosave gets back from one save. */
export type SaveActionResult =
  | { ok: true; version: number; updatedAt: string }
  | { ok: false; reason: "conflict" | "not_found" | "invalid" | "error"; error?: string }

export type ActionResult = { ok: true } | { ok: false; error: string }
