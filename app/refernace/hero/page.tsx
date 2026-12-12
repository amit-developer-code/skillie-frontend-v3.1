import Link from "next/link"

import { heroVersions } from "@/components/landing/sections/hero"
import { Navigation } from "@/components/landing/sections/navigation"
import { cn } from "@/lib/utils"

import p from "../preview.module.css"

/** The version the landing page uses (app/page.tsx). Keep in step with it. */
const LIVE = "editorial"

export default function HeroVersionsPage() {
  return (
    <div className={p.page}>
      <div className={p.top}>
        <p className={p.crumbs}>
          <Link href="/refernace">Sections</Link> / Hero
        </p>
        <h1 className={p.title}>Hero</h1>
        <p className={p.lead}>
          {heroVersions.length} versions, each under the live navigation. Switch the landing page
          with <code>&lt;Hero version=&quot;…&quot; /&gt;</code> in <code>app/page.tsx</code>.
        </p>
      </div>

      <ol className={p.list}>
        {heroVersions.map((version, index) => {
          const { Component } = version
          return (
            <li key={version.id} className={p.version} id={version.id}>
              <div className={p.meta}>
                <span className={p.tag}>V{index + 1}</span>
                <h2 className={p.name}>{version.name}</h2>
                <code>{version.id}</code>
                {version.id === LIVE && <span className={p.live}>Live on the landing page</span>}
                <Link href={`/refernace/hero/${version.id}`} className={p.open}>
                  Open full page
                </Link>
              </div>
              <p className={p.desc}>{version.description}</p>

              <div>
                <p className={p.label}>Desktop</p>
                <div className={p.frame}>
                  <Navigation version="index" />
                  <Component />
                </div>
              </div>

              <div>
                <p className={p.label}>Phone · 390 px</p>
                <div className={p.phoneRow}>
                  <iframe
                    className={cn(p.phone, p.phoneTall)}
                    src={`/refernace/hero/${version.id}`}
                    title={`${version.name} hero at phone width`}
                    loading="lazy"
                  />
                  <p className={p.phoneNote}>
                    Scroll inside the frame to see the whole hero at phone width.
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
