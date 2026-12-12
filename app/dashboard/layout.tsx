import { Suspense } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { CurrentNavUser } from "@/components/current-nav-user"
import { NavUserSkeleton } from "@/components/nav-user"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar
          user={
            <Suspense fallback={<NavUserSkeleton />}>
              <CurrentNavUser />
            </Suspense>
          }
        />
        <SidebarInset>{children}</SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
