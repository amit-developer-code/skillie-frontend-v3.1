import type { Metadata } from "next"

import { BoldAuthPage } from "@/components/auth-bold/bold-auth-page"
import { SignupForm } from "@/components/signup-form"

export const metadata: Metadata = {
  title: "Sign up · Skillie",
}

export default function Page() {
  return (
    <BoldAuthPage>
      <SignupForm />
    </BoldAuthPage>
  )
}
