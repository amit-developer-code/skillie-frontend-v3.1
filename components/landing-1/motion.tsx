"use client"

import { useEffect } from "react"

import s from "@/components/landing-v2/v2.module.css"

/**
 * Scroll-in motion for /landing-1 that works in every browser (no scroll-driven CSS).
 * Marks each card, heading block and heading highlight as "out", then flips it to "in"
 * when it enters the viewport; v2.module.css (.unified) animates the change. Siblings
 * get a stagger index so grids arrive one by one. Under reduced motion the CSS keeps the
 * fade but drops the movement. Without JS nothing is hidden.
 */
export function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`.${s.unified}`)
    if (!root) return

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(`.${s.reveal}, .${s.h2} mark, .${s.ctaTitle} mark`),
    )
    const set = new Set<Element>(targets)

    for (const el of targets) {
      const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => set.has(c)) : []
      el.style.setProperty("--stagger", String(Math.min(Math.max(siblings.indexOf(el), 0), 6)))
      el.dataset.motion = "out"
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          ;(entry.target as HTMLElement).dataset.motion = "in"
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )
    targets.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      targets.forEach((el) => delete el.dataset.motion)
    }
  }, [])

  return null
}
