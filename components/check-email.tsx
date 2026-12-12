"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon, MailOpen01Icon } from "@hugeicons/core-free-icons"

import { resendVerificationAction, verifyEmailAction } from "@/lib/api/auth"
import { useApiAction } from "@/hooks/use-api-action"
import { AuthAlert, AuthLink } from "@/components/auth-fields"
import { Button } from "@/components/ui/button"

function Badge({ icon }: { icon: typeof MailOpen01Icon }) {
  return (
    <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-elevation-2">
      <HugeiconsIcon icon={icon} strokeWidth={1.5} className="size-7" />
    </span>
  )
}

/**
 * After sign-up: where the link went, and a way to send it again.
 * `delivery` says what really happened to the email: "logged" means email
 * sending isn't set up and the link is only in the server log.
 */
export function CheckEmail({ email, delivery }: { email: string; delivery: "sent" | "logged" | "failed" }) {
  const [state, action, pending] = React.useActionState(resendVerificationAction, {})
  const sent = delivery === "sent"
  const address = <strong className="font-medium break-all text-foreground">{email || "your email"}</strong>

  return (
    <div className="flex w-full flex-col gap-6">
      <Badge icon={MailOpen01Icon} />
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          {delivery === "logged" ? "Confirm your email" : "Check your inbox"}
        </h1>
        {delivery === "sent" && (
          <p className="text-sm text-muted-foreground">
            We sent a confirmation link to {address}. Click it to confirm your email and log in. The link
            works for 24 hours.
          </p>
        )}
        {delivery === "logged" && (
          <p className="text-sm text-muted-foreground">
            Your account for {address} is ready, but email sending isn&apos;t set up on this server yet, so
            no email was sent. The confirmation link was printed in the server log (the terminal running the
            app). Add <code className="text-foreground">RESEND_API_KEY</code> to send real emails.
          </p>
        )}
        {delivery === "failed" && (
          <p className="text-sm text-muted-foreground">
            Your account for {address} is ready, but we couldn&apos;t send the confirmation email. Send it
            again below.
          </p>
        )}
      </div>

      <form action={action} className="flex flex-col gap-3">
        <input type="hidden" name="email" value={email} />
        <Button type="submit" variant={delivery === "failed" ? "default" : "outline"} disabled={pending || !email}>
          {pending ? "Sending…" : sent ? "Send the link again" : "Send the link"}
        </Button>
        {state.message && <AuthAlert tone="info">{state.message}</AuthAlert>}
        {state.error && <AuthAlert>{state.error}</AuthAlert>}
      </form>

      <p className="text-sm text-muted-foreground">
        Can&apos;t find it? Check your spam folder. Wrong address?{" "}
        <AuthLink href="/signup">Sign up again</AuthLink> or <AuthLink href="/login">log in</AuthLink>.
      </p>
    </div>
  )
}

/** The page the verification link opens: one click confirms the email. */
export function ConfirmEmail({ token }: { token: string }) {
  const [state, action, pending] = useApiAction(verifyEmailAction, {})

  return (
    <div className="flex w-full flex-col gap-6">
      <Badge icon={CheckmarkCircle02Icon} />
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground">Confirm your email</h1>
        <p className="text-sm text-muted-foreground">One click and your Skillie account is ready.</p>
      </div>
      {state.error || !token ? (
        <>
          <AuthAlert>{state.error ?? "This link is incomplete. Open the link from the email again."}</AuthAlert>
          <p className="text-sm text-muted-foreground">
            <AuthLink href="/login">Log in</AuthLink> with your email and password to get a new link.
          </p>
        </>
      ) : (
        <form action={action}>
          <input type="hidden" name="token" value={token} />
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Confirming…" : "Confirm my email"}
          </Button>
        </form>
      )}
    </div>
  )
}
