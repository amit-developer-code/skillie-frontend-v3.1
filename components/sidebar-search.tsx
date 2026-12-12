"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import {
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

// The platform never changes, so there is nothing to subscribe to.
const subscribeToNothing = () => () => {}

// ⌘K / Ctrl+K focuses the search. A full command palette is still to come.
export function SidebarSearch() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const { setOpen } = useSidebar()
  const modifier = React.useSyncExternalStore(
    subscribeToNothing,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl"),
    () => "⌘"
  )

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen(true)
        inputRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [setOpen])

  return (
    <>
      <div className="relative group-data-[collapsible=icon]:hidden">
        <label htmlFor="sidebar-search" className="sr-only">
          Search
        </label>
        <HugeiconsIcon
          icon={Search01Icon}
          strokeWidth={1.5}
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-foreground"
        />
        <SidebarInput
          ref={inputRef}
          id="sidebar-search"
          type="search"
          placeholder="Search"
          className="h-11 border-transparent bg-muted pr-20 pl-11"
        />
        <div className="pointer-events-none absolute top-1/2 right-2 flex -translate-y-1/2 gap-1">
          <kbd className="flex h-7 min-w-7 items-center justify-center rounded-md bg-card px-1.5 font-sans text-xs font-medium text-foreground shadow-elevation-1">
            {modifier}
          </kbd>
          <kbd className="flex size-7 items-center justify-center rounded-md bg-card font-sans text-xs font-medium text-foreground shadow-elevation-1">
            K
          </kbd>
        </div>
      </div>

      <SidebarMenu className="hidden group-data-[collapsible=icon]:flex">
        <SidebarMenuItem>
          <SidebarMenuButton
            tooltip="Search"
            onClick={() => {
              setOpen(true)
              // Wait for the panel to expand before focusing.
              setTimeout(() => inputRef.current?.focus(), 200)
            }}
          >
            <HugeiconsIcon icon={Search01Icon} strokeWidth={1.5} />
            <span>Search</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </>
  )
}
