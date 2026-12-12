import { cn } from "@/lib/utils"

import styles from "./landing.module.css"

export type Draft = {
  name: string
  role: string
  email: string
  summary: string
}

export type TemplateId = "essential" | "classic" | "modern"

export const SAMPLE_DRAFT: Draft = {
  name: "Alex Morgan",
  role: "Product Designer",
  email: "alex@example.com",
  summary:
    "Product designer turning complex problems into clear, thoughtful experiences. Bringing a collaborative approach to research, strategy, and everyday design decisions.",
}

const templateClass: Record<TemplateId, string | undefined> = {
  essential: undefined,
  classic: styles.sheetClassic,
  modern: styles.sheetModern,
}

// A sample resume. Only the four `Draft` fields are editable; the rest is
// fixed sample content.
export function ResumeSheet({
  data = SAMPLE_DRAFT,
  template = "essential",
  className,
}: {
  data?: Draft
  template?: TemplateId
  className?: string
}) {
  return (
    <div className={cn(styles.sheet, templateClass[template], className)}>
      <h3>{data.name}</h3>
      <div className={styles.role}>{data.role}</div>
      <div className={styles.contact}>
        {data.email} &nbsp; · &nbsp; Portfolio available on request
      </div>
      <h4>Profile</h4>
      <p>{data.summary}</p>
      <h4>
        Experience <small>/ SAMPLE</small>
      </h4>
      <div className={styles.job}>
        <span>Senior Product Designer</span>
        <span>2023 — Present</span>
      </div>
      <p>Studio North · Design team</p>
      <ul>
        <li>Led product discovery and translated research into accessible digital experiences.</li>
        <li>Partnered with engineering to build a cohesive design system.</li>
      </ul>
      <div className={styles.job} style={{ marginTop: 12 }}>
        <span>Product Designer</span>
        <span>2020 — 2023</span>
      </div>
      <p>Forma · Product team</p>
      <ul>
        <li>Designed intuitive journeys from early concepts to final interfaces.</li>
      </ul>
      <h4>
        Education <small>/ SAMPLE</small>
      </h4>
      <div className={styles.job}>
        <span>Bachelor of Design</span>
        <span>2016 — 2020</span>
      </div>
      <p>School of Design</p>
      <h4>Skills</h4>
      <div className={styles.tags}>
        <span>Product design</span>
        <span>User research</span>
        <span>Figma</span>
        <span>Prototyping</span>
      </div>
    </div>
  )
}
