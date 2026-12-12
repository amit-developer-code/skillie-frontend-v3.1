import { notFound } from "next/navigation"

import { footerVersions } from "@/components/landing/sections/footer"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return footerVersions.map((version) => ({ version: version.id }))
}

/** One footer version on its own: the live navigation, a placeholder page, then the footer. */
export default async function FooterVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = footerVersions.find((item) => item.id === id)
  if (!version) notFound()

  const { Component } = version
  return (
    <div className={p.page}>
      <Navigation version="index" />
      <Skeleton />
      <Component />
    </div>
  )
}
