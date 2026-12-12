import { cn } from "@/lib/utils"
import { AuthIllustration } from "@/components/auth-illustration"

// The tinted panel with the arch from reference A. `compact` is the short
// version shown above the form on small screens.
export function AuthShowcase({
  compact = false,
  className,
}: {
  compact?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden bg-[linear-gradient(160deg,#e2eafc_0%,#c1d3fe_55%,#abc4ff_100%)]",
        className
      )}
    >
      {/* Soft glow and a dot grid that fades out toward the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-brand-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.7)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_70%)] bg-size-[22px_22px]"
      />

      {!compact && (
        <div className="relative flex max-w-md flex-col gap-4 px-12 pt-14 xl:px-16 xl:pt-16">
          <span className="w-fit rounded-full bg-white/70 px-3 py-1 text-xs font-medium tracking-wide text-brand-800">
            Resume builder
          </span>
          <h2 className="font-heading text-3xl font-semibold text-foreground">
            Build a resume that gets you noticed
          </h2>
          <p className="text-sm text-muted-foreground">
            Pick a template, fill in your story and download a polished,
            ATS-friendly PDF in minutes.
          </p>
        </div>
      )}

      <div
        className={cn(
          "relative mx-auto mt-auto aspect-[4/5]",
          compact ? "w-44 text-xs" : "w-[min(58%,26rem)] text-base"
        )}
      >
        <div
          aria-hidden="true"
          className="absolute -inset-x-[22%] -top-[17%] bottom-0 rounded-t-full border border-white/40"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-x-[11%] -top-[8.5%] bottom-0 rounded-t-full border border-white/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-t-full bg-white/40 ring-1 ring-white/70 ring-inset"
        />
        <AuthIllustration className="absolute top-[24%] left-1/2 w-[60%] -translate-x-1/2" />
      </div>
    </div>
  )
}
