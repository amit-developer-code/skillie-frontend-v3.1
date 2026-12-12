import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"

import { getResumeUsage } from "@/lib/api/server"
import { DashboardHeader } from "@/components/dashboard-header"
import { NewResumeForm } from "@/components/resume/new-resume-form"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "New resume · Skillie",
}

export default function Page() {
  return (
    <>
      <DashboardHeader title="New resume" />
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-4 pt-2 pb-10 md:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-xl font-semibold">New resume</h1>
          <p className="text-sm text-muted-foreground">
            Pick a look and a starting point. You can change the template at any time.
          </p>
        </div>
        <Suspense fallback={<Skeleton className="h-96 rounded-[1.25rem]" />}>
          <NewResume />
        </Suspense>
      </div>
    </>
  )
}

async function NewResume() {
  const usage = await getResumeUsage()

  if (!usage.canCreate) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[1.25rem] bg-card px-6 py-14 text-center ring-1 ring-border">
        <h2 className="font-heading text-xl font-semibold">
          You&apos;ve used all {usage.limit} resumes on the free plan
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Delete a resume to make room for a new one. Plans with more resumes are coming soon.
        </p>
        <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>
          Back to my resumes
        </Link>
      </div>
    )
  }

  return <NewResumeForm used={usage.used} limit={usage.limit} />
}
