import type { Metadata } from "next"

import { cn } from "@/lib/utils"
import { display } from "@/components/landing/fonts"
import s from "@/components/landing/home.module.css"
import { EvidenceSection } from "@/components/landing/sections/evidence"
import { Hero } from "@/components/landing/sections/hero"
import { HowSection } from "@/components/landing/sections/how"
import { Navigation } from "@/components/landing/sections/navigation"
import { PillarsSection } from "@/components/landing/sections/pillars"
import { PracticeSection } from "@/components/landing/sections/practice"
import { PromiseSection } from "@/components/landing/sections/promise"
import { RewardsSection } from "@/components/landing/sections/rewards"
import { RoadmapSection } from "@/components/landing/sections/roadmap"
import { ToolsSection } from "@/components/landing/sections/tools"

export const metadata: Metadata = {
  title: "Skillie — Learn the right skills. Prove you're ready.",
  description:
    "Pick the job you want. Skillie shows the skills you're missing, gives you a roadmap with the right resources in the right order, and helps you turn what you learn into evidence employers can see.",
  // Kept as a reference after the swap with `/`; keep it out of search results.
  robots: { index: false, follow: false },
}

/**
 * Reference landing page (was `/` until it swapped places with the bold design,
 * now at app/page.tsx). Each section is a versioned component (compare them at
 * /refernace). Only the sections picked so far are on the page; the rest of
 * docs/landing-page-layout.md is added as each one gets its versions.
 */
export default function ReferenceLanding() {
  return (
    <div className={cn(s.root, display.variable)}>
      <Navigation version="index" />

      <main>
        {/* 01 Hero */}
        <Hero version="editorial" />

        {/* 02 Six-step promise */}
        <PromiseSection version="ticker" />

        {/* 03 Six career pillars */}
        <PillarsSection version="orbit" />

        {/* 04 How it works */}
        <HowSection version="compact" />

        {/* 05 Roadmap deep-dive */}
        <RoadmapSection version="annotated" />

        {/* 06 Evidence and readiness */}
        <EvidenceSection version="matrix" />

        {/* 07 Practice and assessments */}
        <PracticeSection version="bento" />

        {/* 08 Career tools */}
        <ToolsSection version="rail" />

        {/* 09 Rewards */}
        <RewardsSection version="kingdom" />
      </main>
    </div>
  )
}
