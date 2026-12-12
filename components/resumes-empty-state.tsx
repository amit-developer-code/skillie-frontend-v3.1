import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { File01Icon, PlusSignIcon } from "@hugeicons/core-free-icons"

import { buttonVariants } from "@/components/ui/button"

export function ResumesEmptyState() {
  return (
    <div className="flex flex-col items-center gap-6 rounded-[1.25rem] bg-card px-6 py-16 text-center ring-1 ring-border">
      <div className="flex size-28 items-center justify-center rounded-full bg-tint-300">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-elevation-2">
          <HugeiconsIcon icon={File01Icon} strokeWidth={1.5} className="size-7" />
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="font-heading text-2xl font-semibold">Create your first resume</h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          Fill in your profile once and start resumes from it, or start one from scratch.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/dashboard/profile" className={buttonVariants({ variant: "outline" })}>
          Fill in my profile
        </Link>
        <Link href="/dashboard/resumes/new" className={buttonVariants()}>
          <HugeiconsIcon icon={PlusSignIcon} strokeWidth={1.5} data-icon="inline-start" />
          New resume
        </Link>
      </div>
    </div>
  )
}
