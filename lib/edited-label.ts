const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/** "Edited just now", "Edited 5 min ago", "Edited 2h ago", "Edited yesterday", "Edited Sep 28". */
export function editedLabel(date: Date, now = Date.now()) {
  const ago = now - date.getTime()
  if (ago < MINUTE) return "Edited just now"
  if (ago < HOUR) return `Edited ${Math.floor(ago / MINUTE)} min ago`
  if (ago < DAY) return `Edited ${Math.floor(ago / HOUR)}h ago`
  if (ago < 2 * DAY) return "Edited yesterday"
  if (ago < 7 * DAY) return `Edited ${Math.floor(ago / DAY)} days ago`
  const sameYear = new Date(now).getFullYear() === date.getFullYear()
  return `Edited ${date.toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  })}`
}
