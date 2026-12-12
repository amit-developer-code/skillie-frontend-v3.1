import Image from "next/image"

import { cn } from "@/lib/utils"

/** The Skillie logo, mark and wordmark (public/logo.svg). Size it by height. */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.svg"
      alt="Skillie"
      width={123}
      height={41}
      className={cn("h-10 w-auto", className)}
    />
  )
}

/** The mark alone (public/logo-mark.svg), for tight spaces like the collapsed sidebar. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-mark.svg"
      alt="Skillie"
      width={40}
      height={41}
      className={cn("h-10 w-auto", className)}
    />
  )
}
