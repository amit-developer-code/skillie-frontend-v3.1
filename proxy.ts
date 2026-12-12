import { NextResponse, type NextRequest } from "next/server"

import { backendUrl } from "@/lib/api/server-url"

// Must match the backend's SESSION_COOKIE. The cookie is encrypted with a
// key only the backend has, so this file can only see whether it is there.
const SESSION_COOKIE = "skillie_session"

/** Ask the backend whether the cookie is a valid session. */
async function isSignedIn(request: NextRequest) {
  try {
    const response = await fetch(`${backendUrl()}/api/auth/me`, {
      headers: { cookie: request.headers.get("cookie") ?? "" },
      cache: "no-store",
    })
    return response.ok
  } catch {
    return false
  }
}

// Optimistic checks only. Pages still verify through the backend.
export async function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION_COOKIE)
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/dashboard") && !hasSession) {
    return NextResponse.redirect(new URL("/login", request.nextUrl))
  }

  // Not /signup/verify: a signed-in person may still confirm another account.
  if ((pathname === "/login" || pathname === "/signup") && hasSession) {
    if (await isSignedIn(request)) {
      return NextResponse.redirect(new URL("/dashboard", request.nextUrl))
    }
    // An expired or unreadable cookie: drop it so /dashboard and /login
    // don't keep sending the person to each other.
    const response = NextResponse.next()
    response.cookies.delete(SESSION_COOKIE)
    return response
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/signup"],
}
