// Resume and profile mutations, run in the browser and backed by the API.
// After a change that the current page shows, call `router.refresh()` so its
// server components fetch the new data.

import type { ProfileContent } from "@/lib/resume/profile"
import type { ResumeDocument } from "@/lib/resume/types"

import { api, type ApiResult } from "./client"
import type { ActionResult, SaveActionResult } from "./types"

const toAction = (result: ApiResult<unknown>): ActionResult =>
  result.ok ? { ok: true } : { ok: false, error: result.message }

export type NewResumeInput = {
  from: "profile" | "blank" | "import"
  template?: string
  /** The imported file's text, when `from` is "import". */
  importText?: string
}

/** Create a resume. Returns its id, or the reason it couldn't be created. */
export async function createResume(
  input: NewResumeInput
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  let data: unknown
  if (input.from === "import") {
    try {
      data = JSON.parse(String(input.importText ?? ""))
    } catch {
      return { ok: false, error: "That file isn't valid JSON. Choose a resume .json file." }
    }
  }
  const result = await api<{ id: string }>("/resumes", {
    method: "POST",
    body: { from: input.from, template: input.template, data },
  })
  return result.ok ? { ok: true, id: result.data.id } : { ok: false, error: result.message }
}

const resumePath = (id: string) => `/resumes/${encodeURIComponent(id)}`

export async function duplicateResume(id: string) {
  return toAction(await api(`${resumePath(id)}/duplicate`, { method: "POST" }))
}

export async function renameResume(id: string, title: string) {
  return toAction(await api(resumePath(id), { method: "PATCH", body: { title } }))
}

export async function deleteResume(id: string) {
  return toAction(await api(resumePath(id), { method: "DELETE" }))
}

export async function restoreResume(id: string) {
  return toAction(await api(`${resumePath(id)}/restore`, { method: "POST" }))
}

/** Autosave from the editor. `version` is the version `document` is based on. */
export async function saveResume(id: string, document: ResumeDocument, version: number): Promise<SaveActionResult> {
  const result = await api<{ version: number; updatedAt: string }>(resumePath(id), {
    method: "PUT",
    body: { document, version },
  })
  if (result.ok) return { ok: true, ...result.data }
  if (result.status === 409) return { ok: false, reason: "conflict" }
  if (result.status === 404) return { ok: false, reason: "not_found" }
  return { ok: false, reason: result.status === 422 ? "invalid" : "error", error: result.message }
}

/**
 * Autosave from the profile page. The profile has no version check (last
 * save wins); `version` is counted up so the editor can treat it like a
 * resume save.
 */
export async function saveProfile(profile: ProfileContent, version: number): Promise<SaveActionResult> {
  const result = await api<{ updatedAt: string }>("/profile", { method: "PUT", body: { profile } })
  if (result.ok) return { ok: true, version: version + 1, updatedAt: result.data.updatedAt }
  return { ok: false, reason: result.status === 422 ? "invalid" : "error", error: result.message }
}
