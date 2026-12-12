import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { PlusSignIcon } from "@hugeicons/core-free-icons"

import { editedLabel } from "@/lib/edited-label"
import { listResumes } from "@/lib/api/server"
import { DashboardHeader } from "@/components/dashboard-header"
import { ResumeCard } from "@/components/resume-card"
import { ResumesEmptyState } from "@/components/resumes-empty-state"
import { ToastProvider } from "@/components/toast"
import { Button, buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Dashboard · Skillie",
}

export default function Page() {
  return (
    <>
      <DashboardHeader title="Dashboard" />

      <div
        id="resumes"
        className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-4 pt-2 pb-10 md:px-6"
      >
        <Suspense fallback={<ResumesSkeleton />}>
          <MyResumes />
        </Suspense>
      </div>
    </>
  )
}

async function MyResumes() {
  const { resumes, usage } = await listResumes()

  return (
    <ToastProvider>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-xl font-semibold">My resumes</h1>
          <p className="text-sm text-muted-foreground">
            {usage.used} of {usage.limit} resumes on the free plan
          </p>
        </div>
        {usage.canCreate ? (
          <Link href="/dashboard/resumes/new" className={buttonVariants()}>
            <HugeiconsIcon icon={PlusSignIcon} strokeWidth={1.5} data-icon="inline-start" />
            New resume
          </Link>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted-foreground">Upgrade coming soon</span>
            <Button disabled>
              <HugeiconsIcon icon={PlusSignIcon} strokeWidth={1.5} data-icon="inline-start" />
              New resume
            </Button>
          </div>
        )}
      </div>

      {resumes.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              editedLabel={editedLabel(new Date(resume.updatedAt))}
              canDuplicate={usage.canCreate}
            />
          ))}
        </div>
      ) : (
        <ResumesEmptyState />
      )}
    </ToastProvider>
  )
}

function ResumesSkeleton() {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-6 w-40 rounded-full" />
          <Skeleton className="h-4 w-56 rounded-full" />
        </div>
        <Skeleton className="h-11 w-36 rounded-full" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-72 rounded-[1.25rem]" />
        ))}
      </div>
    </>
  )
}
