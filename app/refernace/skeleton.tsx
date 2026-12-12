import { cn } from "@/lib/utils"

import p from "./preview.module.css"

/** Grey placeholder page shown under a section version in previews. */
export function Skeleton({ dark = false, tall = false }: { dark?: boolean; tall?: boolean }) {
  return (
    <div className={cn(p.skeleton, dark && p.skeletonDark, tall && p.tall)} aria-hidden="true">
      <div className={p.lines}>
        <span className={p.big} style={{ width: "85%" }} />
        <span className={p.big} style={{ width: "60%" }} />
        <span style={{ width: "90%", marginTop: 12 }} />
        <span style={{ width: "75%" }} />
        <span style={{ width: "40%" }} />
      </div>
      <div className={p.block} />
    </div>
  )
}
