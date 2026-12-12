import type { Metadata } from "next"
import { Suspense } from "react"

import { AuthPage } from "@/components/auth-page"
import { ConfirmEmail } from "@/components/check-email"

export const metadata: Metadata = {
  title: "Confirm your email · Skillie",
  // The URL carries a one-time token.
  referrer: "no-referrer",
  robots: { index: false },
}

export default function Page({ searchParams }: PageProps<"/signup/verify">) {
  return (
    <AuthPage>
      <Suspense fallback={null}>
        {searchParams.then((params) => (
          <ConfirmEmail token={typeof params.token === "string" ? params.token : ""} />
        ))}
      </Suspense>
    </AuthPage>
  )
}
