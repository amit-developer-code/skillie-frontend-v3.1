"use client"

import { useState } from "react"

import { saveProfile } from "@/lib/api/resumes"
import { profileToResume, resumeToProfile, type ProfileContent } from "@/lib/resume/profile"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

import { EditorForm } from "./editor/editor-form"
import { SaveIndicator } from "./editor/save-indicator"
import { useResumeEditor } from "./editor/use-resume-editor"

/** The user's profile form, autosaved to their user record. */
export function ProfileEditor({ initialProfile }: { initialProfile: ProfileContent }) {
  const [initialDocument] = useState(() => profileToResume(initialProfile))
  const { doc, dispatch, status, retry } = useResumeEditor({
    initialDocument,
    initialVersion: 0,
    save: (next, version) => saveProfile(resumeToProfile(next), version),
  })

  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-2 px-4 md:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 data-vertical:h-4 data-vertical:self-auto" />
        <h1 className="text-base font-medium">Profile</h1>
        <div className="ml-3">
          <SaveIndicator status={status} onRetry={retry} />
        </div>
      </header>

      <div className="flex w-full flex-col gap-3 px-4 pt-2 pb-10 md:px-6">
        <div className="rounded-[1.25rem] bg-secondary px-5 py-4 text-sm text-secondary-foreground">
          Your details, entered once. A resume created “From my profile” starts with them, and you
          can still change each resume on its own.
        </div>
        <EditorForm doc={doc} dispatch={dispatch} variant="profile" />
      </div>
    </>
  )
}
