import type { ReactNode } from "react"
import Link from "next/link"
import { AuthShowcase } from "@/components/auth-showcase"
import { Logo } from "@/components/logo"

/** The split layout shared by login, sign-up and the email confirmation pages. */
export function AuthPage({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh w-full bg-background lg:grid-cols-2 lg:p-4">
      <div className="flex flex-col px-4 py-6 sm:px-8 lg:px-12 lg:py-8">
        <Link
          href="/"
          className="flex w-fit items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </Link>

        <main className="flex flex-1 flex-col items-center justify-center py-8 lg:py-12">
          <AuthShowcase
            compact
            className="mb-10 h-56 w-full max-w-sm rounded-[1.5rem] lg:hidden"
          />
          <div className="w-full max-w-sm">{children}</div>
        </main>

        <p className="text-center text-xs text-muted-foreground lg:text-left">
          © 2026 Skillie. All rights reserved.
        </p>
      </div>

      <AuthShowcase className="hidden rounded-[2rem] lg:flex" />
    </div>
  )
}
