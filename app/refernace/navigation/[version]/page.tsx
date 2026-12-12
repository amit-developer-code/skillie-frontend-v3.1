import { notFound } from "next/navigation"

import { navigationVersions } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return navigationVersions.map((version) => ({ version: version.id }))
}

/** One navigation version on its own over a long placeholder page, to try scrolling and the menu. */
export default async function NavigationVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = navigationVersions.find((item) => item.id === id)
  if (!version) notFound()

  const { Component } = version
  const dark = "dark" in version && version.dark
  return (
    <div className={p.page}>
      <Component />
      <Skeleton dark={dark} tall />
    </div>
  )
}
