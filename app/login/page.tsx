import type { Metadata } from "next"

import { BoldAuthPage } from "@/components/auth-bold/bold-auth-page"
import { LoginForm } from "@/components/login-form"

export const metadata: Metadata = {
  title: "Log in · Skillie",
}

export default function Page() {
  return (
    <BoldAuthPage>
      <LoginForm />
    </BoldAuthPage>
  )
}
