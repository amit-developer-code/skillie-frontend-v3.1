"use client"

import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Mail01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { loginAction, resendVerificationAction } from "@/lib/api/auth"
import { useApiAction } from "@/hooks/use-api-action"
import { AuthAlert, AuthLink, IconField, PasswordField, SocialSignIn } from "@/components/auth-fields"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

const authErrors: Record<string, string> = {
  cancelled: "Google sign-in was cancelled.",
  google: "We couldn't sign you in with Google. Please try again.",
}

function AuthErrorMessage() {
  const error = useSearchParams().get("error")
  const message = error ? authErrors[error] : undefined
  return message ? <AuthAlert>{message}</AuthAlert> : null
}

/** For a correct password on an unconfirmed account: send the link again. */
function ResendLink({ email }: { email: string }) {
  const [state, action, pending] = React.useActionState(resendVerificationAction, {})
  return (
    <form action={action} className="-mt-3 flex flex-col gap-2">
      <input type="hidden" name="email" value={email} />
      <Button type="submit" variant="soft" size="sm" className="self-start" disabled={pending}>
        {pending ? "Sending…" : "Send the link again"}
      </Button>
      {state.message && <AuthAlert tone="info">{state.message}</AuthAlert>}
      {state.error && <AuthAlert>{state.error}</AuthAlert>}
    </form>
  )
}

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  const [state, action, pending] = useApiAction(loginAction, {})

  return (
    <div className={cn("flex w-full flex-col gap-8", className)} {...props}>
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          Welcome <mark>back!</mark>
        </h1>
        <p className="text-sm text-muted-foreground">Pick up where you left off.</p>
      </div>

      <React.Suspense fallback={null}>
        <AuthErrorMessage />
      </React.Suspense>

      {state.error && <AuthAlert>{state.error}</AuthAlert>}
      {state.unverified && state.email && <ResendLink email={state.email} />}

      {/* `key` re-mounts the form after an error so the email stays filled in. */}
      <form action={action} key={state.email ?? ""}>
        <FieldGroup className="gap-6">
          <IconField
            id="email"
            label="Email"
            icon={Mail01Icon}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state.email}
            required
          />

          <div className="flex flex-col gap-2">
            <PasswordField autoComplete="current-password" placeholder="Enter your password" required />
            <Link
              href="#"
              className="self-end rounded-sm text-xs font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Forgot password?
            </Link>
          </div>

          <Button type="submit" className="mt-2 w-full" disabled={pending}>
            {pending ? "Logging in…" : "Login"}
          </Button>

          <SocialSignIn />

          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account? <AuthLink href="/signup">Sign up</AuthLink>
          </p>
        </FieldGroup>
      </form>
    </div>
  )
}
