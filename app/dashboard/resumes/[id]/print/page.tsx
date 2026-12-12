import type { Metadata } from "next"
import { Suspense } from "react"

import { getResume } from "@/lib/api/server"
import { PrintResume } from "@/components/resume/print-resume"

export const metadata: Metadata = {
  title: "Download PDF · Skillie",
}

// Opened from the dashboard's "Download": shows the resume and opens the
// browser's print dialog, where "Save as PDF" makes the file.
export default function Page({ params }: PageProps<"/dashboard/resumes/[id]/print">) {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Preparing your PDF…</p>}>
      {params.then(({ id }) => (
        <Print id={id} />
      ))}
    </Suspense>
  )
}

async function Print({ id }: { id: string }) {
  // Answers with the 404 page when the resume is missing or isn't the user's.
  const resume = await getResume(id)
  return <PrintResume id={resume.id} doc={resume.document} />
}
