import type { ComponentType } from "react"

import { has, safeHref, stripProtocol, textBlocks, type Contact } from "@/lib/resume/format"
import type { ResumeDocument, ResumeTheme } from "@/lib/resume/types"

export type TemplateProps = {
  doc: ResumeDocument
  /**
   * Render contact details as links. Off for thumbnails: they sit inside
   * links and buttons, and a link inside a link is invalid HTML (the browser
   * re-nests it, which breaks hydration).
   */
  links: boolean
}

/**
 * A resume template. `Component` renders the inside of the A4 sheet from a
 * normalized document; `className` (from the template's CSS module) is put on
 * the sheet itself. Elements marked `data-fit` are shrunk to fit on one line.
 */
export type ResumeTemplate = {
  /** Stored in `resume.template`. */
  id: string
  name: string
  description: string
  /** Used when the resume's own theme fields are "". */
  theme: ResumeTheme
  className: string
  Component: ComponentType<TemplateProps>
}

/** Plain text as paragraphs and bullet lists (see `textBlocks`). */
export function RichText({ text, bulletsClassName }: { text: string; bulletsClassName?: string }) {
  return textBlocks(text).map((block, i) =>
    block.type === "bullets" ? (
      <ul key={i} className={bulletsClassName}>
        {block.items.map((item, j) => (
          <li key={j}>{item}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>
        {block.lines.map((line, j) => (
          <span key={j}>
            {j > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
    )
  )
}

export function BulletList({ items, className }: { items: string[]; className?: string }) {
  const list = items.filter(has)
  if (!list.length) return null
  return (
    <ul className={className}>
      {list.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export function ContactLink({
  contact,
  linked,
  className,
}: {
  contact: Contact
  linked: boolean
  className?: string
}) {
  return linked && contact.href ? (
    <a className={className} href={contact.href}>
      {contact.value}
    </a>
  ) : (
    <span className={className}>{contact.value}</span>
  )
}

/** A URL shown without its protocol; a link only when `linked` and the URL is safe. */
export function UrlLink({ url, linked, className }: { url: string; linked: boolean; className?: string }) {
  const contact: Contact = { type: "url", tag: "W", label: "Link", value: stripProtocol(url), href: safeHref(url) }
  return <ContactLink contact={contact} linked={linked} className={className} />
}
