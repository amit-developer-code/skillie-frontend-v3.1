import { getCurrentUser } from "@/lib/api/server"
import { NavUser } from "@/components/nav-user"

// Reads the session, so render it behind a <Suspense> boundary.
export async function CurrentNavUser() {
  const user = await getCurrentUser()
  return <NavUser user={user} />
}
