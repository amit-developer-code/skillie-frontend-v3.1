import Link from "next/link"

import type { ResumeSummary } from "@/lib/api/types"
import { ResumeThumbnail } from "@/components/resume/resume-thumbnail"
import { ResumeCardMenu } from "@/components/resume-card-menu"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

export function ResumeCard({
  resume,
  editedLabel,
  canDuplicate,
}: {
  resume: ResumeSummary
  editedLabel: string
  canDuplicate: boolean
}) {
  const href = `/dashboard/resumes/${resume.id}`

  return (
    <Card className="gap-0 p-0 transition-shadow duration-150 ease-out hover:shadow-elevation-1">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="m-2 mb-0 flex h-48 justify-center overflow-hidden rounded-2xl bg-muted px-6 pt-6"
      >
        <ResumeThumbnail doc={resume.document} scale={0.2} className="rounded-t-md shadow-elevation-1" />
      </Link>

      <div className="flex items-start gap-2 px-5 pt-4 pb-5">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 className="truncate text-base font-semibold">
            <Link href={href} className="rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
              {resume.title}
            </Link>
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">{editedLabel}</span>
            <Badge variant={resume.status === "published" ? "success" : "default"}>
              {resume.status === "published" ? "Published" : "Draft"}
            </Badge>
          </div>
        </div>
        <ResumeCardMenu id={resume.id} title={resume.title} canDuplicate={canDuplicate} />
      </div>
    </Card>
  )
}
