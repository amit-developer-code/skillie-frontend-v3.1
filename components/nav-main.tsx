"use client"

import { Suspense } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export type NavItem = {
  title: string
  url: string
  icon: IconSvgElement
  badge?: number
}

// On pages with an unknown dynamic segment (e.g. /dashboard/resumes/[id]) the
// pathname only exists at request time, so the active highlight streams in
// behind Suspense; the fallback is the same menu with nothing highlighted.
export function NavMain({ label, items }: { label: string; items: NavItem[] }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <Suspense fallback={<NavMenu items={items} pathname={null} />}>
        <ActiveNavMenu items={items} />
      </Suspense>
    </SidebarGroup>
  )
}

function ActiveNavMenu({ items }: { items: NavItem[] }) {
  return <NavMenu items={items} pathname={usePathname()} />
}

function NavMenu({ items, pathname }: { items: NavItem[]; pathname: string | null }) {
  return (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton
            isActive={item.url === pathname}
            tooltip={item.title}
            render={<Link href={item.url} />}
          >
            <HugeiconsIcon icon={item.icon} strokeWidth={1.5} />
            <span>{item.title}</span>
          </SidebarMenuButton>
          {item.badge !== undefined && (
            <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
          )}
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
