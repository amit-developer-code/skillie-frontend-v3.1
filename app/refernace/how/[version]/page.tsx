import { notFound } from "next/navigation"

import { howVersions } from "@/components/landing/sections/how"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return howVersions.map((version) => ({ version: version.id }))
}

/** One “How it works” version on its own, under the live navigation, with a placeholder page after it. */
export default async function HowVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = howVersions.find((item) => item.id === id)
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
