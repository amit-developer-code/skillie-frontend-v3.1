import Link from "next/link"

import { navigationVersions } from "@/components/landing/sections/navigation"

import p from "../preview.module.css"
import { Skeleton } from "../skeleton"

/** The version the landing page uses (app/page.tsx). Keep in step with it. */
const LIVE = "index"

export default function NavigationVersionsPage() {
  return (
    <div className={p.page}>
      <div className={p.top}>
        <p className={p.crumbs}>
          <Link href="/refernace">Sections</Link> / Navigation
        </p>
        <h1 className={p.title}>Navigation</h1>
        <p className={p.lead}>
          {navigationVersions.length} versions. Each is shown at full width with a placeholder page
          under it, and at phone width with its menu. Switch the landing page with{" "}
          <code>&lt;Navigation version=&quot;…&quot; /&gt;</code> in <code>app/page.tsx</code>.
        </p>
      </div>

      <ol className={p.list}>
        {navigationVersions.map((version, index) => {
          const { Component } = version
          const dark = "dark" in version && version.dark
          return (
            <li key={version.id} className={p.version} id={version.id}>
              <div className={p.meta}>
                <span className={p.tag}>V{index + 1}</span>
                <h2 className={p.name}>{version.name}</h2>
                <code>{version.id}</code>
                {version.id === LIVE && <span className={p.live}>Live on the landing page</span>}
                <Link href={`/refernace/navigation/${version.id}`} className={p.open}>
                  Open full page
                </Link>
              </div>
              <p className={p.desc}>{version.description}</p>

              <div>
                <p className={p.label}>Desktop</p>
                <div className={p.frame}>
                  <Component />
                  <Skeleton dark={dark} />
                </div>
              </div>

              <div>
                <p className={p.label}>Phone · 390 px</p>
                <div className={p.phoneRow}>
                  <iframe
                    className={p.phone}
                    src={`/refernace/navigation/${version.id}`}
                    title={`${version.name} navigation at phone width`}
                    loading="lazy"
                  />
                  <p className={p.phoneNote}>
                    Below 1024 px the links move into the menu button. Tap it in the frame to try
                    the menu.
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
