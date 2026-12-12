// Reading and immutably updating a document by a dotted path such as
// "work.2.highlights", used by the editor's form fields.

type Container = Record<string, unknown> | unknown[]

export function getIn(obj: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>((value, key) => (value == null ? value : (value as Record<string, unknown>)[key]), obj)
}

/** A copy of `obj` with `value` at `path`; only the objects along the path are copied. */
export function setIn<T>(obj: T, path: string, value: unknown): T {
  const [key, ...rest] = path.split(".")
  const container = obj as Container
  const next = rest.length ? setIn((container as Record<string, unknown>)[key], rest.join("."), value) : value
  if (Array.isArray(container)) {
    const copy = [...container]
    copy[Number(key)] = next
    return copy as T
  }
  return { ...container, [key]: next } as T
}
