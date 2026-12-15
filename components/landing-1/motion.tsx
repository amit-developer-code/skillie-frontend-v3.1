"use client"

import { useEffect } from "react"

import s from "@/components/landing-v2/v2.module.css"

/**
 * Scroll-in motion for the home page (components/landing-1) that works in every browser (no scroll-driven CSS).
 * Marks each card, heading block and heading highlight as "out", then flips it to "in"
 * when it enters the viewport; v2.module.css (.unified) animates the change. Siblings
 * get a stagger index so grids arrive one by one. Under reduced motion the CSS keeps the
 * fade but drops the movement. Without JS nothing is hidden. It also runs the
 * number count-ups and the typing placeholder in the hero search (skipped under
 * reduced motion).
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

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const stopCounters = reduce ? () => {} : countUp(root)
    const stopTyping = reduce ? () => {} : typePlaceholder(root)

    return () => {
      stopCounters()
      stopTyping()
      observer.disconnect()
      targets.forEach((el) => delete el.dataset.motion)
    }
  }, [])

  return null
}

/**
 * Big numbers (Level up tiles, prices) count up from zero the first time they scroll
 * into view. Only the digits in the element's first text node change, so the layout
 * and the final text are exactly what the server rendered.
 */
function countUp(root: HTMLElement) {
  const frames = new Set<number>()
  const els = Array.from(root.querySelectorAll<HTMLElement>(`.${s.level}, .${s.price}`))

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        const node = Array.from(entry.target.childNodes).find(
          (n): n is Text => n.nodeType === Node.TEXT_NODE && /\d/.test(n.textContent ?? ""),
        )
        const match = node?.textContent?.match(/\d[\d,]*/)
        if (!node || !match) continue
        const original = node.textContent ?? ""
        const target = Number(match[0].replace(/,/g, ""))
        if (target < 2) continue
        const [before, after] = [original.slice(0, match.index), original.slice((match.index ?? 0) + match[0].length)]
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1000, 1)
          const value = Math.round(target * (1 - Math.pow(1 - p, 3)))
          node.textContent = before + value.toLocaleString("en-IN") + after
          if (p < 1) frames.add(requestAnimationFrame(tick))
          else node.textContent = original
        }
        frames.add(requestAnimationFrame(tick))
      }
    },
    { rootMargin: "0px 0px -15% 0px" },
  )
  els.forEach((el) => observer.observe(el))

  return () => {
    observer.disconnect()
    frames.forEach(cancelAnimationFrame)
  }
}

/**
 * The hero search placeholder types out example roles, so people see what to enter.
 * Stops as soon as the field is focused or has text, and puts the plain prompt back.
 */
function typePlaceholder(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>("#hero-role")
  if (!input) return () => {}

  const plain = input.placeholder
  const roles = ["Frontend developer", "Data analyst", "UI/UX designer", "Product manager", "Digital marketer"]
  let timer = 0
  let role = 0
  let chars = 0
  let deleting = false
  let stopped = false

  const step = () => {
    if (stopped) return
    const word = roles[role]
    chars += deleting ? -1 : 1
    input.placeholder = `Try “${word.slice(0, chars)}”`
    let wait = deleting ? 35 : 75
    if (!deleting && chars === word.length) {
      deleting = true
      wait = 1600
    } else if (deleting && chars === 0) {
      deleting = false
      role = (role + 1) % roles.length
      wait = 300
    }
    timer = window.setTimeout(step, wait)
  }

  const stop = () => {
    if (stopped) return
    stopped = true
    window.clearTimeout(timer)
    input.placeholder = plain
  }

  input.addEventListener("focus", stop)
  input.addEventListener("input", stop)
  timer = window.setTimeout(step, 1400)

  return () => {
    stop()
    input.removeEventListener("focus", stop)
    input.removeEventListener("input", stop)
  }
}
