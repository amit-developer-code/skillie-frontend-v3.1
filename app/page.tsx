import type { Metadata } from "next"

import { cn } from "@/lib/utils"
import { Landing1 } from "@/components/landing-1/page"
import { loud } from "@/components/landing-v2/fonts"
import x from "@/components/landing-1/l1.module.css"
import s from "@/components/landing-v2/v2.module.css"

export const metadata: Metadata = {
  title: "Skillie — Learn the right skills. Prove you're ready.",
  description:
    "Skillie is a career-prep platform: pick the job you want, see the skills you're missing, follow a roadmap with the right resources, prove your skills and turn them into a resume, portfolio and interview prep.",
}

/**
 * Home page: the bold design (components/landing-1), with one sample student's story
 * running through it. It swapped places with the sectioned landing page, which is now
 * kept as a reference at /landing-1 (app/landing-1/page.tsx).
 */
export default function Home() {
  return (
    <div className={cn(s.page, s.unified, x.indigo, loud.variable)}>
      <Landing1 />
    </div>
  )
}
