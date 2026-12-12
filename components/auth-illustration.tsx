import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  Download01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

// Placeholder art for the auth arch until the 3D illustration set is chosen
// (design doc §9). Purely decorative. Sizes inside scale with the font size.
export function AuthIllustration({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative select-none", className)}>
      <div className="aspect-[3/4] w-full -rotate-3 rounded-[1.25em] bg-white p-[9%] shadow-[0_24px_48px_-12px_rgb(61_52_139/0.28)]">
        <div className="flex items-center gap-[7%]">
          <div className="aspect-square w-[22%] shrink-0 rounded-full bg-brand-gradient" />
          <div className="flex flex-1 flex-col gap-[0.4em]">
            <div className="h-[0.55em] w-4/5 rounded-full bg-ink" />
            <div className="h-[0.4em] w-1/2 rounded-full bg-tint-500" />
          </div>
        </div>

        <ResumeSection lines={["w-full", "w-11/12", "w-3/4"]} />
        <ResumeSection lines={["w-full", "w-2/3"]} />

        <div className="mt-[9%] flex flex-wrap gap-[0.35em]">
          <span className="h-[0.9em] w-[24%] rounded-full bg-tint-100" />
          <span className="h-[0.9em] w-[30%] rounded-full bg-tint-300" />
          <span className="h-[0.9em] w-[20%] rounded-full bg-tint-100" />
        </div>
      </div>

      <Chip className="-top-[7%] -right-[18%] rotate-6">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={1.5} className="size-4 text-[#1e7a4f]" />
        ATS ready
      </Chip>

      <Chip className="-right-[22%] bottom-[16%] hidden -rotate-3 lg:flex">
        <HugeiconsIcon icon={Download01Icon} strokeWidth={1.5} className="size-4" />
        PDF export
      </Chip>

      <div className="absolute -bottom-[5%] -left-[14%] flex size-[3.25em] items-center justify-center rounded-[1em] bg-brand-gradient text-white shadow-elevation-2">
        <HugeiconsIcon icon={SparklesIcon} strokeWidth={1.5} className="size-[1.5em]" />
      </div>
    </div>
  )
}

function Chip({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "absolute flex items-center gap-1.5 rounded-full bg-white py-1.5 pr-3 pl-2 text-xs font-medium whitespace-nowrap text-brand-800 shadow-elevation-2",
        className
      )}
    >
      {children}
    </div>
  )
}

function ResumeSection({ lines }: { lines: string[] }) {
  return (
    <div className="mt-[11%] flex flex-col gap-[0.45em]">
      <div className="mb-[0.2em] h-[0.5em] w-1/3 rounded-full bg-brand-500" />
      {lines.map((width, index) => (
        <div key={index} className={cn("h-[0.4em] rounded-full bg-tint-200", width)} />
      ))}
    </div>
  )
}
