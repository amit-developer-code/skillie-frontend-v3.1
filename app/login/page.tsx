import type { Metadata } from "next"

import { AuthPage } from "@/components/auth-page"
import { LoginForm } from "@/components/login-form"

export const metadata: Metadata = {
  title: "Log in · Skillie",
}

export default function Page() {
  return (
    <AuthPage>
      <LoginForm />
    </AuthPage>
  )
}
