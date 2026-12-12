// Display helpers shared by every template. They turn the structured
// document into display values; each template decides how to lay them out.

import { DEFAULT_SECTION_TITLES } from "./document"
import type { ResumeDocument, ResumeLocation, SectionKey } from "./types"

export const has = (s: unknown): s is string => typeof s === "string" && s.trim() !== ""

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** "2021-03" → "Mar 2021"; anything else is shown as typed. */
export function formatDate(s: string) {
  const m = s.trim().match(/^(\d{4})-(\d{2})(?:-\d{2})?$/)
  if (m && +m[2] >= 1 && +m[2] <= 12) return `${MONTHS[+m[2] - 1]} ${m[1]}`
  return s.trim()
}

export function dateRange(start: string, end: string, current = false) {
  return [formatDate(start), current ? "Present" : formatDate(end)].filter(Boolean).join(" - ")
}

export function fullName(doc: ResumeDocument) {
  return [doc.basics.firstName, doc.basics.lastName].map((s) => s.trim()).filter(Boolean).join(" ")
}

export function formatLocation(loc: ResumeLocation) {
  return [loc.address, loc.city, [loc.region, loc.postalCode].filter(has).join(" "), loc.country]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(", ")
}

export function sectionTitle(doc: ResumeDocument, key: SectionKey) {
  return doc.sectionTitles[key] || DEFAULT_SECTION_TITLES[key]
}

/** "https://www.example.com/" → "example.com", for display. */
export const stripProtocol = (url: string) =>
  url.trim().replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "")

const SAFE_SCHEMES = /^(https?|mailto|tel):/i

/**
 * An href that is safe to render, or "" if it isn't. Bare domains get
 * https://; any scheme other than http(s), mailto and tel (such as
 * `javascript:`) is dropped.
 */
export function safeHref(url: string) {
  const value = url.trim()
  if (!value) return ""
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return SAFE_SCHEMES.test(value) ? value : ""
  return `https://${value}`
}

/** An image src that is safe to render: an https URL or an inline image. */
export function safeImageSrc(src: string) {
  const value = src.trim()
  return /^(https:\/\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(value) ? value : ""
}

export type Contact = {
  type: "email" | "phone" | "location" | "url" | "profile"
  /** One letter, for templates that show a lettered strip. */
  tag: string
  label: string
  value: string
  href: string
}

/** Contact lines derived from `basics`, in display order. Empty ones are left out. */
export function contacts(doc: ResumeDocument): Contact[] {
  const b = doc.basics
  const email = b.email.trim()
  const phone = b.phone.trim()
  const list: Contact[] = [
    { type: "email", tag: "E", label: "Email", value: email, href: email && safeHref(`mailto:${email}`) },
    { type: "phone", tag: "P", label: "Phone", value: phone, href: phone && `tel:${phone.replace(/[^\d+]/g, "")}` },
    { type: "location", tag: "A", label: "Address", value: formatLocation(b.location), href: "" },
    { type: "url", tag: "W", label: "Website", value: stripProtocol(b.url), href: safeHref(b.url) },
    ...b.profiles.map((p): Contact => ({
      type: "profile",
      tag: (p.network.trim()[0] || "•").toUpperCase(),
      label: p.network.trim() || "Profile",
      value: p.username.trim() || stripProtocol(p.url),
      href: safeHref(p.url),
    })),
  ]
  return list.filter((c) => c.value)
}

/** The non-empty entries of each list section. */
export function sections(doc: ResumeDocument) {
  return {
    work: doc.work.filter(
      (w) => [w.company, w.position, w.startDate, w.endDate, w.summary].some(has) || w.highlights.some(has)
    ),
    projects: doc.projects.filter(
      (p) =>
        [p.name, p.url, p.startDate, p.endDate, p.description].some(has) ||
        p.highlights.some(has) ||
        p.keywords.some(has)
    ),
    education: doc.education.filter((e) =>
      [e.institution, e.studyType, e.area, e.startDate, e.endDate, e.score].some(has)
    ),
    skills: doc.skills
      .map((s) => ({ name: s.name.trim(), keywords: s.keywords.filter(has) }))
      .filter((s) => s.name || s.keywords.length),
  }
}

export type TextBlock = { type: "paragraph"; lines: string[] } | { type: "bullets"; items: string[] }

/**
 * Plain text → blocks. A blank line starts a new block; a block made only of
 * "- " lines becomes a bullet list.
 */
export function textBlocks(text: string): TextBlock[] {
  const bullet = /^[-•*]\s+/
  return text
    .split(/\n\s*\n/)
    .map((block) => block.split("\n").map((l) => l.trim()).filter(Boolean))
    .filter((ls) => ls.length > 0)
    .map((ls): TextBlock =>
      ls.every((l) => bullet.test(l))
        ? { type: "bullets", items: ls.map((l) => l.replace(bullet, "")) }
        : { type: "paragraph", lines: ls }
    )
}

/** A file-name-safe slug of the person's name, e.g. "steve-warner". */
export function fileSlug(doc: ResumeDocument) {
  return (
    fullName(doc).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "resume"
  )
}
