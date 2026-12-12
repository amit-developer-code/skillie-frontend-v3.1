import type { ReactNode } from "react"

import { contacts, dateRange, has, sectionTitle, sections } from "@/lib/resume/format"

import { BulletList, ContactLink, RichText, UrlLink, type ResumeTemplate, type TemplateProps } from "./shared"
import s from "./timeline.module.css"

// "Label | 2020 - Present" where each side wraps as a whole unit.
function MetaLine({ label, range }: { label: string; range: string }) {
  const parts: ReactNode[] = []
  if (has(label)) parts.push(<span key="label" className={s.chunk}>{label.trim()}</span>)
  if (range) parts.push(<span key="range" className={`${s.chunk} ${s.nowrap}`}>{range}</span>)
  return parts.flatMap((part, i) => (i > 0 ? [<span key={`sep${i}`} className={s.sep}>|</span>, part] : [part]))
}

function Timeline({ doc, links }: TemplateProps) {
  const b = doc.basics
  const { work, projects, education, skills } = sections(doc)
  const contactList = contacts(doc)
  const noName = !has(b.firstName) && !has(b.lastName)

  const workSection = work.length > 0 && (
    <section>
      <h2 className={s.heading}>{sectionTitle(doc, "work")}</h2>
      {work.map((w, i) => {
        const company = [w.company, w.location].filter(has).join(", ")
        const range = dateRange(w.startDate, w.endDate, w.current)
        return (
          <div key={i} className={s.job}>
            {company && <div className={s.company}>{company}</div>}
            {(has(w.position) || range) && (
              <div className={s.meta}>
                <MetaLine label={w.position} range={range} />
              </div>
            )}
            <div className={s.text}>
              <RichText text={w.summary} bulletsClassName={s.bullets} />
              <BulletList items={w.highlights} className={s.bullets} />
            </div>
          </div>
        )
      })}
    </section>
  )

  const projectsSection = projects.length > 0 && (
    <section className={s.projectsSection}>
      <h2 className={s.heading}>{sectionTitle(doc, "projects")}</h2>
      {projects.map((p, i) => {
        const range = dateRange(p.startDate, p.endDate)
        const tech = p.keywords.filter(has).join(" · ")
        return (
          <div key={i} className={s.job}>
            {has(p.name) && <div className={s.company}>{p.name}</div>}
            {range && <div className={s.meta}>{range}</div>}
            <div className={s.text}>
              <RichText text={p.description} bulletsClassName={s.bullets} />
              <BulletList items={p.highlights} className={s.bullets} />
            </div>
            {(tech || has(p.url)) && (
              <div className={s.projectFoot}>
                {tech && <div>{tech}</div>}
                {has(p.url) && <UrlLink url={p.url} linked={links} />}
              </div>
            )}
          </div>
        )
      })}
    </section>
  )

  const skillsSection = skills.length > 0 && (
    <section className={s.skillsSection}>
      <h2 className={s.heading}>{sectionTitle(doc, "skills")}</h2>
      {skills.map((group, i) => (
        <div key={i} className={s.skillGroup}>
          {group.name && <div className={s.group}>{group.name}</div>}
          <BulletList items={group.keywords} className={s.skills} />
        </div>
      ))}
    </section>
  )

  const educationSection = education.length > 0 && (
    <section className={s.educationSection}>
      <h2 className={s.heading}>{sectionTitle(doc, "education")}</h2>
      <div className={s.educationList}>
        {education.map((e, i) => {
          const range = dateRange(e.startDate, e.endDate)
          const detail = [e.area, e.score].filter(has).join(" · ")
          return (
            <div key={i} className={s.education}>
              {has(e.studyType) && <div className={s.degree}>{e.studyType}</div>}
              {(has(e.institution) || range) && (
                <div className={s.educationLine}>
                  <MetaLine label={e.institution} range={range} />
                </div>
              )}
              {detail && <div className={s.educationLine}>{detail}</div>}
            </div>
          )
        })}
      </div>
    </section>
  )

  return (
    <>
      <header className={s.header}>
        <div className={s.name}>
          <div className={s.first} data-fit>
            {noName ? <span className={s.placeholder}>Your</span> : b.firstName}
          </div>
          <div className={s.last} data-fit>
            {noName ? <span className={s.placeholder}>Name</span> : b.lastName}
          </div>
        </div>
      </header>
      <div className={s.band}>
        <div className={s.titleBox}>
          <div className={s.title} data-fit>{b.label}</div>
        </div>
        {contactList.length > 0 && (
          <div className={s.contact}>
            {contactList.map((c, i) => [
              <div key={`t${i}`} className={s.tag}>{c.tag}</div>,
              <div key={`v${i}`} className={s.contactValue} data-fit>
                <ContactLink contact={c} linked={links} />
              </div>,
            ])}
          </div>
        )}
        <div className={s.edge} />
      </div>
      <div className={s.body}>
        {has(b.summary) && (
          <section>
            <h2 className={s.heading}>{sectionTitle(doc, "summary")}</h2>
            <div className={s.text}>
              <RichText text={b.summary} bulletsClassName={s.bullets} />
            </div>
          </section>
        )}
        {(workSection || projectsSection || skillsSection || educationSection) && (
          <div className={s.columns}>
            <div className={s.main}>
              {workSection}
              {projectsSection}
            </div>
            <aside className={s.side}>
              {skillsSection}
              {educationSection}
            </aside>
          </div>
        )}
      </div>
    </>
  )
}

export const timeline: ResumeTemplate = {
  id: "timeline",
  name: "Timeline",
  description: "Monochrome, letter-spaced name, timeline rail with dots.",
  theme: { accent: "#1b1b1b", paper: "#f0f0ef" },
  className: s.root,
  Component: Timeline,
}
