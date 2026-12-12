import Link from "next/link"

import { pillarsVersions } from "@/components/landing/sections/pillars"
import { cn } from "@/lib/utils"

import p from "../preview.module.css"

/** The version the landing page uses (app/page.tsx). Keep in step with it. */
const LIVE = "orbit"

export default function PillarsVersionsPage() {
  return (
    <div className={p.page}>
      <div className={p.top}>
        <p className={p.crumbs}>
          <Link href="/refernace">Sections</Link> / Six career pillars
        </p>
        <h1 className={p.title}>Six career pillars</h1>
        <p className={p.lead}>
          {pillarsVersions.length} versions of the product section. Switch the landing
          page with <code>&lt;PillarsSection version=&quot;…&quot; /&gt;</code> in{" "}
          <code>app/page.tsx</code>.
        </p>
      </div>

      <ol className={p.list}>
        {pillarsVersions.map((version, index) => {
          const { Component } = version
          return (
            <li key={version.id} className={p.version} id={version.id}>
              <div className={p.meta}>
                <span className={p.tag}>V{index + 1}</span>
                <h2 className={p.name}>{version.name}</h2>
                <code>{version.id}</code>
                {version.id === LIVE && <span className={p.live}>Live on the landing page</span>}
                <Link href={`/refernace/pillars/${version.id}`} className={p.open}>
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
                    src={`/refernace/pillars/${version.id}`}
                    title={`${version.name} pillars at phone width`}
                    loading="lazy"
                  />
                  <p className={p.phoneNote}>
                    Shown under the live navigation. Scroll inside the frame to see all six pillars.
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
