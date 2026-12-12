import { notFound } from "next/navigation"

import { practiceVersions } from "@/components/landing/sections/practice"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return practiceVersions.map((version) => ({ version: version.id }))
}

/** One practice version on its own, under the live navigation, with a placeholder page after it. */
export default async function PracticeVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = practiceVersions.find((item) => item.id === id)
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
