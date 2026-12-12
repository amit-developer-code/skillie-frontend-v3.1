import { notFound } from "next/navigation"

import { pillarsVersions } from "@/components/landing/sections/pillars"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return pillarsVersions.map((version) => ({ version: version.id }))
}

/** One pillars version on its own, under the live navigation, with a placeholder page after it. */
export default async function PillarsVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = pillarsVersions.find((item) => item.id === id)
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
