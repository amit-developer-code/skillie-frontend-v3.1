import type { Metadata } from "next"

import { cn } from "@/lib/utils"
import { Landing1 } from "@/components/landing-1/page"
import { loud } from "@/components/landing-v2/fonts"
import x from "@/components/landing-1/l1.module.css"
import s from "@/components/landing-v2/v2.module.css"

export const metadata: Metadata = {
  title: "Skillie — Pick a job. Close the gap. Prove it.",
  description:
    "Skillie is a career-prep platform: pick the job you want, see the skills you're missing, follow a roadmap with the right resources, prove your skills and turn them into a resume, portfolio and interview prep.",
  // A design under review while `/` is rebuilt; keep it out of search results.
  robots: { index: false, follow: false },
}

/** Landing page version 1: the loud design from /landing, with the full story of what Skillie does. */
export default function Landing1Page() {
  return (
    <div className={cn(s.page, s.unified, x.indigo, loud.variable)}>
      <Landing1 />
    </div>
  )
}
