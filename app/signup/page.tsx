import type { Metadata } from "next"

import { AuthPage } from "@/components/auth-page"
import { SignupForm } from "@/components/signup-form"

export const metadata: Metadata = {
  title: "Sign up · Skillie",
}

export default function Page() {
  return (
    <AuthPage>
      <SignupForm />
    </AuthPage>
  )
}
