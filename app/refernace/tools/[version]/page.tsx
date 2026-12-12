import { notFound } from "next/navigation"

import { toolsVersions } from "@/components/landing/sections/tools"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return toolsVersions.map((version) => ({ version: version.id }))
}

/** One career tools version on its own, under the live navigation, with a placeholder page after it. */
export default async function ToolsVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = toolsVersions.find((item) => item.id === id)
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
