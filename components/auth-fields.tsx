"use client"

import * as React from "react"
import Link from "next/link"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { LockPasswordIcon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { GoogleLogo, LinkedInLogo } from "@/components/social-logos"

const iconClass =
  "pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"

/** A floating-label input with an icon, as on the login page. */
export function IconField({
  id,
  label,
  icon,
  error,
  hint,
  ...props
}: Omit<React.ComponentProps<typeof Input>, "id"> & {
  id: string
  label: string
  icon: IconSvgElement
  error?: string
  hint?: string
}) {
  return (
    <Field variant="floating" data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <HugeiconsIcon icon={icon} strokeWidth={1.5} className={iconClass} />
        <Input
          id={id}
          name={id}
          className="pl-11"
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-note` : undefined}
          {...props}
        />
      </div>
      {(error || hint) && (
        <FieldDescription id={`${id}-note`} className={error ? "text-destructive" : "text-xs"}>
          {error || hint}
        </FieldDescription>
      )}
    </Field>
  )
}

/** A password input with a show/hide toggle. */
export function PasswordField({
  id = "password",
  label = "Password",
  error,
  hint,
  ...props
}: Omit<React.ComponentProps<typeof Input>, "id" | "type"> & {
  id?: string
  label?: string
  error?: string
  hint?: string
}) {
  const [visible, setVisible] = React.useState(false)

  return (
    <Field variant="floating" data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <HugeiconsIcon icon={LockPasswordIcon} strokeWidth={1.5} className={iconClass} />
        <Input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          className="pr-13 pl-11"
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-note` : undefined}
          {...props}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-accent-foreground"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((value) => !value)}
        >
          <HugeiconsIcon icon={visible ? ViewOffSlashIcon : ViewIcon} strokeWidth={1.5} />
        </Button>
      </div>
      {(error || hint) && (
        <FieldDescription id={`${id}-note`} className={error ? "text-destructive" : "text-xs"}>
          {error || hint}
        </FieldDescription>
      )}
    </Field>
  )
}

// `href` is a full-page navigation into an OAuth route handler, not a client route.
const socialProviders = [
  { name: "Google", logo: GoogleLogo, href: "/api/auth/google" },
  { name: "LinkedIn", logo: LinkedInLogo, href: undefined },
]

/** "or" separator plus the social sign-in buttons. Google both signs in and signs up. */
export function SocialSignIn() {
  return (
    <>
      <FieldSeparator>or</FieldSeparator>
      <div className="grid grid-cols-2 gap-3">
        {socialProviders.map(({ name, logo: Logo, href }) => (
          <Button
            key={name}
            variant="outline"
            aria-label={`Continue with ${name}`}
            {...(href
              ? { nativeButton: false, render: <a href={href} /> }
              : { type: "button" as const })}
          >
            <Logo className="size-4" />
            {name}
          </Button>
        ))}
      </div>
    </>
  )
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      {children}
    </Link>
  )
}

export function AuthAlert({ tone = "error", children }: { tone?: "error" | "info"; children: React.ReactNode }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={
        tone === "error"
          ? "rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive"
          : "rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground"
      }
    >
      {children}
    </p>
  )
}
