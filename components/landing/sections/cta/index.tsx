import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { LogoMark } from "@/components/logo"

import s from "./cta.module.css"

const roles = [
  { label: "Frontend developer", href: "/signup?role=Frontend+developer" },
  { label: "Data analyst", href: "/signup?role=Data+analyst" },
  { label: "UI/UX designer", href: "/signup?role=UI%2FUX+designer" },
]

/** 14 · Final call to action: an indigo band with the tagline and one action. */
export function CtaSection({ id = "start" }: { id?: string }) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <div className={s.band}>
          <div className={s.text}>
            <span className={s.mark}>
              <LogoMark className="h-9" />
            </span>
            <h2 className={s.h2}>
              Your skills. Your story. <em>Your next step.</em>
            </h2>
            <p>Pick a role and see your roadmap in a few minutes.</p>
          </div>
          <div className={s.actions}>
            <Link href="/signup" className={s.btnLight}>
              Choose your target role
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </Link>
            <p className={s.try}>
              <span>Try:</span>
              {roles.map((role) => (
                <Link key={role.label} href={role.href}>
                  {role.label}
                </Link>
              ))}
            </p>
            <small>Free to start · Your progress stays yours</small>
          </div>
        </div>
      </div>
    </section>
  )
}
