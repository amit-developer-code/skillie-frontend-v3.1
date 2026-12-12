import type { Metadata } from "next"
import { Suspense } from "react"

import { AuthPage } from "@/components/auth-page"
import { CheckEmail } from "@/components/check-email"

export const metadata: Metadata = {
  title: "Check your inbox · Skillie",
}

export default function Page({ searchParams }: PageProps<"/signup/check-email">) {
  return (
    <AuthPage>
      <Suspense fallback={null}>
        {searchParams.then((params) => (
          <CheckEmail
            email={typeof params.email === "string" ? params.email : ""}
            delivery={params.delivery === "logged" || params.delivery === "failed" ? params.delivery : "sent"}
          />
        ))}
      </Suspense>
    </AuthPage>
  )
}
