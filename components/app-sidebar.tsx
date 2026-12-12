"use client"

import * as React from "react"
import Link from "next/link"
import {
  DashboardSquare01Icon,
  File01Icon,
  LayoutTemplateIcon,
  Settings02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import { Logo, LogoMark } from "@/components/logo"
import { NavMain, type NavItem } from "@/components/nav-main"
import { SidebarSearch } from "@/components/sidebar-search"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const menuItems: NavItem[] = [
  { title: "Dashboard", url: "/dashboard", icon: DashboardSquare01Icon },
  // The dashboard is the resume list; the hash keeps only "Dashboard" highlighted there.
  { title: "Resumes", url: "/dashboard#resumes", icon: File01Icon },
  { title: "Templates", url: "/dashboard/templates", icon: LayoutTemplateIcon },
]

const accountItems: NavItem[] = [
  { title: "Profile", url: "/dashboard/profile", icon: UserIcon },
  { title: "Settings", url: "#", icon: Settings02Icon },
]

// `user` is a server-rendered slot so the session read stays on the server.
export function AppSidebar({
  user,
  ...props
}: React.ComponentProps<typeof Sidebar> & { user: React.ReactNode }) {
  return (
    <Sidebar variant="floating" collapsible="icon" {...props}>
      <SidebarHeader className="gap-4 p-3 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <Logo className="group-data-[collapsible=icon]:hidden" />
          <LogoMark className="hidden group-data-[collapsible=icon]:block" />
        </Link>
        <SidebarSearch />
      </SidebarHeader>

      <SidebarContent className="gap-2">
        <NavMain label="Menu" items={menuItems} />
        <SidebarSeparator className="mx-4 group-data-[collapsible=icon]:mx-3" />
        <NavMain label="Account" items={accountItems} />
      </SidebarContent>

      <SidebarFooter className="p-3 group-data-[collapsible=icon]:px-2">
        {user}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
