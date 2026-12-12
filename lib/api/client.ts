// Calls to the backend from the browser. They go to this site's own /api,
// which next.config.ts forwards to the backend, so the session cookie is
// first-party and sent automatically.

export type ApiFailure = {
  ok: false
  /** 0 when the server couldn't be reached. */
  status: number
  /** Machine-readable reason from the backend, e.g. "conflict" or "resume_limit". */
  code: string
  /** Safe to show to the user. */
  message: string
  field?: string
}

export type ApiResult<T> = { ok: true; data: T } | ApiFailure

const GENERIC_ERROR = "Something went wrong. Please try again."

export async function api<T = void>(
  path: string,
  { method = "GET", body }: { method?: string; body?: unknown } = {}
): Promise<ApiResult<T>> {
  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: "same-origin",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    return {
      ok: false,
      status: 0,
      code: "network",
      message: "Couldn't reach the server. Check your connection and try again.",
    }
  }

  const data: unknown = response.status === 204 ? undefined : await response.json().catch(() => undefined)
  if (response.ok) return { ok: true, data: data as T }

  const error = (data && typeof data === "object" ? data : {}) as Record<string, unknown>
  return {
    ok: false,
    status: response.status,
    code: typeof error.code === "string" ? error.code : "error",
    message: typeof error.message === "string" ? error.message : GENERIC_ERROR,
    field: typeof error.field === "string" ? error.field : undefined,
  }
}
