"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Crown02Icon,
  Logout03Icon,
  PlusSignIcon,
  Settings02Icon,
  UnfoldMoreIcon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { logout } from "@/lib/api/auth"
import { Skeleton } from "@/components/ui/skeleton"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

type User = {
  name: string
  email: string
  avatar?: string
}

const menuItemClass =
  "h-11 gap-3 rounded-lg px-3 text-sm [&_svg:not([class*='size-'])]:size-5"

function UserAvatar({ user }: { user: User }) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)

  return (
    <Avatar className="size-10 rounded-xl after:rounded-xl">
      {user.avatar && (
        <AvatarImage
          src={user.avatar}
          alt=""
          referrerPolicy="no-referrer"
          className="rounded-xl"
        />
      )}
      <AvatarFallback className="rounded-xl bg-tint-300 text-sm font-semibold text-brand-800">
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}

function UserDetails({ user }: { user: User }) {
  return (
    <div className="grid flex-1 text-left leading-tight">
      <span className="truncate text-sm font-semibold text-foreground">
        {user.name}
      </span>
      <span className="truncate text-xs text-muted-foreground">
        {user.email}
      </span>
    </div>
  )
}

export function NavUserSkeleton() {
  return (
    <div className="flex h-12 items-center gap-3 px-2">
      <Skeleton className="size-10 shrink-0 rounded-xl" />
      <div className="grid flex-1 gap-1.5 group-data-[collapsible=icon]:hidden">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
  )
}

export function NavUser({ user }: { user: User }) {
  const { isMobile } = useSidebar()
  const router = useRouter()
  const [isLoggingOut, startLogout] = React.useTransition()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="gap-3 px-2 aria-expanded:bg-muted"
              />
            }
          >
            <UserAvatar user={user} />
            <UserDetails user={user} />
            <HugeiconsIcon
              icon={UnfoldMoreIcon}
              strokeWidth={1.5}
              className="ml-auto size-4! text-muted-foreground"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-64 rounded-[1.25rem] p-2 shadow-elevation-2 ring-border"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={12}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex items-center gap-3 px-2 py-2 font-normal">
                <UserAvatar user={user} />
                <UserDetails user={user} />
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            <div className="mt-1 rounded-2xl bg-muted p-1.5">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  className={menuItemClass}
                  render={<Link href="/dashboard/profile" />}
                >
                  <HugeiconsIcon icon={UserIcon} strokeWidth={1.5} />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className={menuItemClass}>
                  <HugeiconsIcon icon={Crown02Icon} strokeWidth={1.5} />
                  Upgrade to Pro
                </DropdownMenuItem>
                <DropdownMenuItem className={menuItemClass}>
                  <HugeiconsIcon icon={Settings02Icon} strokeWidth={1.5} />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator className="mx-2 my-1.5 bg-border" />

              <DropdownMenuGroup>
                <DropdownMenuItem className={menuItemClass}>
                  <HugeiconsIcon icon={PlusSignIcon} strokeWidth={1.5} />
                  Add account
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={menuItemClass}
                  disabled={isLoggingOut}
                  onClick={() =>
                    startLogout(async () => {
                      await logout()
                      router.replace("/login")
                      // Drop cached pages that belonged to the signed-in user.
                      router.refresh()
                    })
                  }
                >
                  <HugeiconsIcon icon={Logout03Icon} strokeWidth={1.5} />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
