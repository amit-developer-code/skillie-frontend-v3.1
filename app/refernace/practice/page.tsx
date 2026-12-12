import Link from "next/link"

import { practiceVersions } from "@/components/landing/sections/practice"
import { cn } from "@/lib/utils"

import p from "../preview.module.css"

/** The version the landing page uses (app/page.tsx). Keep in step with it. */
const LIVE = "bento"

export default function PracticeVersionsPage() {
  return (
    <div className={p.page}>
      <div className={p.top}>
        <p className={p.crumbs}>
          <Link href="/refernace">Sections</Link> / Practice and assessments
        </p>
        <h1 className={p.title}>Practice and assessments</h1>
        <p className={p.lead}>
          {practiceVersions.length} versions of the practice section. Switch the landing
          page with <code>&lt;PracticeSection version=&quot;…&quot; /&gt;</code> in{" "}
          <code>app/page.tsx</code>.
        </p>
      </div>

      <ol className={p.list}>
        {practiceVersions.map((version, index) => {
          const { Component } = version
          return (
            <li key={version.id} className={p.version} id={version.id}>
              <div className={p.meta}>
                <span className={p.tag}>V{index + 1}</span>
                <h2 className={p.name}>{version.name}</h2>
                <code>{version.id}</code>
                {version.id === LIVE && <span className={p.live}>Live on the landing page</span>}
                <Link href={`/refernace/practice/${version.id}`} className={p.open}>
                  Open full page
                </Link>
              </div>
              <p className={p.desc}>{version.description}</p>

              <div>
                <p className={p.label}>Desktop</p>
                <div className={p.frame}>
                  <Component />
                </div>
              </div>

              <div>
                <p className={p.label}>Phone · 390 px</p>
                <div className={p.phoneRow}>
                  <iframe
                    className={cn(p.phone, p.phoneTall)}
                    src={`/refernace/practice/${version.id}`}
                    title={`${version.name} practice section at phone width`}
                    loading="lazy"
                  />
                  <p className={p.phoneNote}>
                    Shown under the live navigation. Scroll inside the frame to see the whole section.
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
