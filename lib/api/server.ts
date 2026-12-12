import "server-only"
import { cache } from "react"
import { cookies } from "next/headers"
import { notFound, redirect } from "next/navigation"

import { backendUrl } from "./server-url"
import type { ResumeDetail, ResumeSummary, ResumeUsage, SessionUser, UserProfile } from "./types"

// Reads from the backend while rendering on the server. The browser's cookies
// are forwarded so the backend sees the signed-in user. Call these only
// inside a <Suspense> boundary: they read request cookies.

/** GET `path` as the signed-in user. Not signed in → /login; not found → 404 page. */
async function get<T>(path: string): Promise<T> {
  const cookieHeader = (await cookies()).toString()
  const response = await fetch(`${backendUrl()}/api${path}`, {
    headers: { cookie: cookieHeader, accept: "application/json" },
    cache: "no-store",
  })
  if (response.status === 401) redirect("/login")
  if (response.status === 404) notFound()
  if (!response.ok) {
    throw new Error(`GET ${path} failed with ${response.status}: ${await response.text()}`)
  }
  return response.json() as Promise<T>
}

/** The one place pages read the signed-in user. Deduplicated per request. */
export const getCurrentUser = cache(async () => (await get<{ user: SessionUser }>("/auth/me")).user)

export const listResumes = () => get<{ resumes: ResumeSummary[]; usage: ResumeUsage }>("/resumes")

export const getResumeUsage = () => get<ResumeUsage>("/resumes/usage")

export const getResume = (id: string) => get<ResumeDetail>(`/resumes/${encodeURIComponent(id)}`)

export const getProfile = () => get<UserProfile>("/profile")
