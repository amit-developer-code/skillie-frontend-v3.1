import { notFound } from "next/navigation"

import { heroVersions } from "@/components/landing/sections/hero"
import { Navigation } from "@/components/landing/sections/navigation"

import p from "../../preview.module.css"
import { Skeleton } from "../../skeleton"

export function generateStaticParams() {
  return heroVersions.map((version) => ({ version: version.id }))
}

/** One hero version on its own, under the live navigation, with a placeholder page after it. */
export default async function HeroVersionPage({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version: id } = await params
  const version = heroVersions.find((item) => item.id === id)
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
