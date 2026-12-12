// Auth form actions, run in the browser and backed by /api/auth/*. Each
// returns the next form state; `redirectTo` asks the form to navigate (see
// hooks/use-api-action.ts).

import { api } from "./client"
import type { SessionUser } from "./types"

const text = (form: FormData, name: string) => String(form.get(name) ?? "")

export async function logout() {
  await api("/auth/logout", { method: "POST" })
}

export type SignupState = {
  error?: string
  field?: "name" | "email" | "password"
  /** What was typed, so the form can be shown again filled in. */
  values?: { name: string; email: string }
  redirectTo?: string
}

export async function signupAction(_previous: SignupState, form: FormData): Promise<SignupState> {
  const values = { name: text(form, "name"), email: text(form, "email") }
  const result = await api<{ email: string; delivery: "sent" | "logged" | "failed" }>("/auth/signup", {
    method: "POST",
    body: { ...values, password: text(form, "password") },
  })
  if (!result.ok) {
    const field = result.field as SignupState["field"]
    return { error: result.message, field, values }
  }

  const params = new URLSearchParams({ email: result.data.email })
  if (result.data.delivery !== "sent") params.set("delivery", result.data.delivery)
  return { values, redirectTo: `/signup/check-email?${params}` }
}

export type LoginState = {
  error?: string
  email?: string
  /** Set when the password was right but the email isn't confirmed yet. */
  unverified?: boolean
  redirectTo?: string
}

export async function loginAction(_previous: LoginState, form: FormData): Promise<LoginState> {
  const email = text(form, "email")
  const result = await api<{ user: SessionUser }>("/auth/login", {
    method: "POST",
    body: { email, password: text(form, "password") },
  })
  if (!result.ok) {
    return { email, error: result.message, unverified: result.code === "unverified" || undefined }
  }
  return { email, redirectTo: "/dashboard" }
}

export type VerifyState = { error?: string; redirectTo?: string }

/** The "Confirm my email" button on the page the verification link opens. */
export async function verifyEmailAction(_previous: VerifyState, form: FormData): Promise<VerifyState> {
  const result = await api<{ user: SessionUser }>("/auth/verify-email", {
    method: "POST",
    body: { token: text(form, "token") },
  })
  if (!result.ok) return { error: result.message }
  return { redirectTo: "/dashboard/profile" }
}

export type ResendState = { message?: string; error?: string }

export async function resendVerificationAction(_previous: ResendState, form: FormData): Promise<ResendState> {
  const result = await api<{ message: string }>("/auth/resend-verification", {
    method: "POST",
    body: { email: text(form, "email") },
  })
  return result.ok ? { message: result.data.message } : { error: result.message }
}
