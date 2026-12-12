import type { Metadata } from "next"

import { DashboardHeader } from "@/components/dashboard-header"
import { TemplateGallery } from "@/components/resume/template-gallery"

export const metadata: Metadata = {
  title: "Templates · Skillie",
}

export default function Page() {
  return (
    <>
      <DashboardHeader title="Templates" />

      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-4 pt-2 pb-10 md:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-xl font-semibold">Templates</h1>
          <p className="text-sm text-muted-foreground">
            Every template shows the same content, so you can switch at any time without losing anything.
          </p>
        </div>
        <TemplateGallery />
      </div>
    </>
  )
}
