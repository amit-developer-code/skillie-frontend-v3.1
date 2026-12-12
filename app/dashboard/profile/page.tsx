import type { Metadata } from "next"
import { Suspense } from "react"

import { getProfile } from "@/lib/api/server"
import { ProfileEditor } from "@/components/resume/profile-editor"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Profile · Skillie",
}

export default function Page() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <Profile />
    </Suspense>
  )
}

async function Profile() {
  const { profile } = await getProfile()
  return <ProfileEditor initialProfile={profile} />
}

function ProfileSkeleton() {
  return (
    <div className="flex w-full flex-col gap-3 px-4 pt-4 pb-10 md:px-6">
      <Skeleton className="h-8 w-40 rounded-full" />
      <Skeleton className="h-16 rounded-[1.25rem]" />
      <Skeleton className="h-64 rounded-[1.25rem]" />
      <Skeleton className="h-48 rounded-[1.25rem]" />
    </div>
  )
}
