"use client"

import * as React from "react"
import { Mail01Icon, UserIcon } from "@hugeicons/core-free-icons"

import { signupAction } from "@/lib/api/auth"
import { useApiAction } from "@/hooks/use-api-action"
import { AuthAlert, AuthLink, IconField, PasswordField, SocialSignIn } from "@/components/auth-fields"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

export function SignupForm() {
  const [state, action, pending] = useApiAction(signupAction, {})
  const errorFor = (field: "name" | "email" | "password") =>
    state.field === field ? state.error : undefined

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          Create your <mark>account</mark>
        </h1>
        <p className="text-sm text-muted-foreground">
          Free for up to 3 resumes. We&apos;ll email you a link to confirm your address.
        </p>
      </div>

      {state.error && !state.field && <AuthAlert>{state.error}</AuthAlert>}

      {/* `key` re-mounts the fields after an error so they show what was typed. */}
      <form action={action} key={JSON.stringify(state.values ?? {})}>
        <FieldGroup className="gap-6">
          <IconField
            id="name"
            label="Full name"
            icon={UserIcon}
            autoComplete="name"
            placeholder="Your name"
            maxLength={80}
            defaultValue={state.values?.name}
            error={errorFor("name")}
            required
          />
          <IconField
            id="email"
            label="Email"
            icon={Mail01Icon}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state.values?.email}
            error={errorFor("email")}
            required
          />
          <PasswordField
            autoComplete="new-password"
            placeholder="Create a password"
            minLength={8}
            maxLength={128}
            hint="At least 8 characters."
            error={errorFor("password")}
            required
          />

          <Button type="submit" className="mt-2 w-full" disabled={pending}>
            {pending ? "Creating account…" : "Create account"}
          </Button>

          <SocialSignIn />

          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <AuthLink href="/login">Log in</AuthLink>
          </p>
        </FieldGroup>
      </form>
    </div>
  )
}
