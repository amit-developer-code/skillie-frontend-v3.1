import { notFound } from "next/navigation"

import { roadmapVersions } from "@/components/landing/sections/roadmap"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return roadmapVersions.map((version) => ({ version: version.id }))
}

/** One roadmap version on its own, under the live navigation, with a placeholder page after it. */
export default async function RoadmapVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = roadmapVersions.find((item) => item.id === id)
  if (!version) notFound()

  const { Component } = version
  return (
    <div className={p.page}>
      <Navigation version="index" />
      <Component />
      <Skeleton />
    </div>
  )
}
