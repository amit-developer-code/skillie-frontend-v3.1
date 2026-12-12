import { cn } from "@/lib/utils"
import type { ResumeDocument } from "@/lib/resume/types"

import { ResumeSheet } from "./resume-sheet"

/**
 * The first page of a resume, scaled down. Static (no text fitting, not
 * interactive), so it renders on the server, e.g. for dashboard cards.
 */
export function ResumeThumbnail({
  doc,
  template,
  scale = 0.2,
  className,
}: {
  doc: ResumeDocument
  template?: string
  scale?: number
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      inert
      className={cn("relative shrink-0 overflow-hidden", className)}
      style={{ width: `calc(210mm * ${scale})`, height: `calc(297mm * ${scale})` }}
    >
      <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
        {/* No links: thumbnails are placed inside links and buttons. */}
        <ResumeSheet doc={doc} template={template} links={false} />
      </div>
    </div>
  )
}
