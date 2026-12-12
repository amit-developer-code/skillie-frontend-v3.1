import Link from "next/link"

import p from "./preview.module.css"

/** Landing-page sections, in page order (docs/landing-page-layout.md). `href` once split into versions. */
const sections: { name: string; href?: string; versions?: number }[] = [
  { name: "Navigation", href: "/refernace/navigation", versions: 15 },
  { name: "Hero", href: "/refernace/hero", versions: 5 },
  { name: "Six-step promise", href: "/refernace/promise", versions: 10 },
  { name: "Six career pillars", href: "/refernace/pillars", versions: 10 },
  { name: "How it works", href: "/refernace/how", versions: 10 },
  { name: "Roadmap deep-dive", href: "/refernace/roadmap", versions: 5 },
  { name: "Evidence and readiness", href: "/refernace/evidence", versions: 10 },
  { name: "Practice and assessments", href: "/refernace/practice", versions: 5 },
  { name: "Career tools", href: "/refernace/tools", versions: 13 },
  { name: "Rewards", href: "/refernace/rewards", versions: 15 },
  { name: "Who it's for" },
  { name: "Free vs Premium" },
  { name: "Trust and fairness" },
  { name: "FAQ" },
  { name: "Final call to action" },
  { name: "Footer", href: "/refernace/footer", versions: 11 },
]

export default function SectionsPage() {
  return (
    <div className={p.page}>
      <div className={p.top}>
        <p className={p.crumbs}>Skillie · internal</p>
        <h1 className={p.title}>Section versions</h1>
        <p className={p.lead}>
          Each landing-page section as its own component, with several versions to compare. Pick
          one per section for the live page.
        </p>
      </div>
      <ul className={p.sections}>
        {sections.map((section) => (
          <li key={section.name}>
            {section.href ? (
              <Link href={section.href} className={p.sectionCard}>
                {section.name}
                <small className={p.ready}>{section.versions} versions</small>
              </Link>
            ) : (
              <div className={p.sectionCard}>
                {section.name}
                <small>Not split yet</small>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
