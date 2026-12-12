import type { Metadata } from "next"
import { Suspense } from "react"

import { getResume } from "@/lib/api/server"
import { ResumeEditor } from "@/components/resume/editor/resume-editor"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Edit resume · Skillie",
}

export default function Page({ params }: PageProps<"/dashboard/resumes/[id]">) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      {params.then(({ id }) => (
        <Editor id={id} />
      ))}
    </Suspense>
  )
}

async function Editor({ id }: { id: string }) {
  // Answers with the 404 page when the resume is missing or isn't the user's.
  const resume = await getResume(id)

  return (
    <ResumeEditor
      // A newer version from the server (after "Reload") starts a fresh editor.
      key={`${resume.id}:${resume.version}`}
      id={resume.id}
      initialDocument={resume.document}
      initialVersion={resume.version}
    />
  )
}

function EditorSkeleton() {
  return (
    <div className="flex h-svh flex-col gap-4 px-4 pt-4 pb-6 md:px-6">
      <Skeleton className="h-8 w-64 rounded-full" />
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(360px,520px)_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-48 rounded-[1.25rem]" />
          <Skeleton className="h-32 rounded-[1.25rem]" />
          <Skeleton className="h-14 rounded-[1.25rem]" />
        </div>
        <Skeleton className="rounded-[1.25rem] max-lg:hidden" />
      </div>
    </div>
  )
}
