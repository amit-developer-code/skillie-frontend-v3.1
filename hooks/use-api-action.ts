"use client"

import { useActionState } from "react"
import { useRouter } from "next/navigation"

/**
 * `useActionState` for a browser-side form action. When the action returns a
 * state with `redirectTo`, navigate there; the form stays pending until the
 * next page has rendered.
 */
export function useApiAction<S extends { redirectTo?: string }>(
  action: (previous: S, form: FormData) => Promise<S>,
  initialState: S
) {
  const router = useRouter()
  return useActionState<S, FormData>(
    async (previous, form) => {
      const next = await action(previous as S, form)
      if (next.redirectTo) router.push(next.redirectTo)
      return next
    },
    initialState as Awaited<S>
  )
}
