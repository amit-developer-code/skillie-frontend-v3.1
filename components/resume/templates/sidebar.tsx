/* eslint-disable @next/next/no-img-element -- the photo is printed; it must not be lazy or resized */
import type { ReactNode } from "react"

import { contacts, dateRange, has, safeImageSrc, sectionTitle, sections } from "@/lib/resume/format"

import { BulletList, ContactLink, RichText, UrlLink, type ResumeTemplate, type TemplateProps } from "./shared"
import s from "./sidebar.module.css"

function SideBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={s.block}>
      <h2 className={s.sideHeading}>{title}</h2>
      {children}
    </section>
  )
}

function MainBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={s.section}>
      <h2 className={s.heading}>{title}</h2>
      {children}
    </section>
  )
}

function Sidebar({ doc, links }: TemplateProps) {
  const b = doc.basics
  const { work, projects, education, skills } = sections(doc)
  const contactList = contacts(doc)
  const photo = safeImageSrc(b.image)
  const noName = !has(b.firstName) && !has(b.lastName)

  return (
    <>
      <aside className={s.side}>
        {photo && <img className={s.photo} src={photo} alt="" />}
        <div>
          <div className={s.first} data-fit>{noName ? "Your" : b.firstName}</div>
          <div className={s.last} data-fit>{noName ? "Name" : b.lastName}</div>
        </div>
        {has(b.label) && <div className={s.label}>{b.label}</div>}

        {contactList.length > 0 && (
          <SideBlock title="Contact">
            <ul className={s.contacts}>
              {contactList.map((c, i) => (
                <li key={i}>
                  <span className={s.contactLabel}>{c.label}</span>
                  <ContactLink contact={c} linked={links} className={s.contactValue} />
                </li>
              ))}
            </ul>
          </SideBlock>
        )}

        {skills.length > 0 && (
          <SideBlock title={sectionTitle(doc, "skills")}>
            {skills.map((group, i) => (
              <div key={i} className={s.skillGroup}>
                {group.name && <div className={s.skillName}>{group.name}</div>}
                {group.keywords.length > 0 && (
                  <div className={s.tags}>
                    {group.keywords.map((k, j) => (
                      <span key={j} className={s.tag}>{k}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </SideBlock>
        )}

        {education.length > 0 && (
          <SideBlock title={sectionTitle(doc, "education")}>
            {education.map((e, i) => {
              const detail = [dateRange(e.startDate, e.endDate), e.score].filter(has).join(" · ")
              return (
                <div key={i} className={s.education}>
                  {has(e.studyType) && <div className={s.degree}>{e.studyType}</div>}
                  {has(e.area) && <div>{e.area}</div>}
                  {has(e.institution) && <div className={s.muted}>{e.institution}</div>}
                  {detail && <div className={s.muted}>{detail}</div>}
                </div>
              )
            })}
          </SideBlock>
        )}
      </aside>

      <div className={s.main}>
        {has(b.summary) && (
          <MainBlock title={sectionTitle(doc, "summary")}>
            <div className={s.text}>
              <RichText text={b.summary} bulletsClassName={s.bullets} />
            </div>
          </MainBlock>
        )}
        {work.length > 0 && (
          <MainBlock title={sectionTitle(doc, "work")}>
            {work.map((w, i) => {
              const org = [w.company, w.location].filter(has).join(", ")
              const range = dateRange(w.startDate, w.endDate, w.current)
              return (
                <div key={i} className={s.job}>
                  <div className={s.jobHead}>
                    <div>
                      {has(w.position) && <div className={s.position}>{w.position}</div>}
                      {org && <div className={s.company}>{org}</div>}
                    </div>
                    {range && <div className={s.dates}>{range}</div>}
                  </div>
                  <div className={s.text}>
                    <RichText text={w.summary} bulletsClassName={s.bullets} />
                    <BulletList items={w.highlights} className={s.bullets} />
                  </div>
                </div>
              )
            })}
          </MainBlock>
        )}
        {projects.length > 0 && (
          <MainBlock title={sectionTitle(doc, "projects")}>
            {projects.map((p, i) => {
              const range = dateRange(p.startDate, p.endDate)
              const tech = p.keywords.filter(has).join(" · ")
              return (
                <div key={i} className={s.job}>
                  <div className={s.jobHead}>
                    <div>
                      {has(p.name) && <div className={s.position}>{p.name}</div>}
                      {has(p.url) && <UrlLink url={p.url} linked={links} className={s.company} />}
                    </div>
                    {range && <div className={s.dates}>{range}</div>}
                  </div>
                  <div className={s.text}>
                    <RichText text={p.description} bulletsClassName={s.bullets} />
                    <BulletList items={p.highlights} className={s.bullets} />
                  </div>
                  {tech && <div className={s.tech}>{tech}</div>}
                </div>
              )
            })}
          </MainBlock>
        )}
      </div>
    </>
  )
}

export const sidebar: ResumeTemplate = {
  id: "sidebar",
  name: "Sidebar",
  description: "Coloured side column with optional photo, clean main column.",
  theme: { accent: "#25313f", paper: "#ffffff" },
  className: s.root,
  Component: Sidebar,
}
