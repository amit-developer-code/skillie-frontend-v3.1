import { notFound } from "next/navigation"

import { promiseVersions } from "@/components/landing/sections/promise"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return promiseVersions.map((version) => ({ version: version.id }))
}

/** One promise version on its own, under the live navigation, with a placeholder page after it. */
export default async function PromiseVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = promiseVersions.find((item) => item.id === id)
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
