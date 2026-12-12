"use client"

import { useEffect, useId, useRef, useState, type CSSProperties } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowDown01Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"

import { navLinks, productLinks } from "./links"
import s from "./navigation.module.css"

/** Closes `open` state on Escape and on a pointer press outside `ref`. */
function useDismiss(open: boolean, close: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close()
    }
    function onPointer(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) close()
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [open, close, ref])
}

/** Menu button and drop-down panel for screens narrower than 1024px. */
export function MobileMenu({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const close = () => setOpen(false)
  useDismiss(open, close, ref)

  return (
    <div ref={ref} className={s.mobile}>
      <button
        type="button"
        className={cn(s.menuButton, dark && s.menuButtonDark)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={22} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <div id={panelId} className={s.mobilePanel} hidden={!open}>
        <ul className={s.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.href + link.label}>
              <a href={link.href} onClick={close}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={s.mobileActions}>
          <Link href="/login" className={s.btnSecondary} onClick={close}>
            Log in
          </Link>
          <Link href="/signup" className={s.btnPrimary} onClick={close}>
            Get started
          </Link>
        </div>
      </div>
    </div>
  )
}

/** "Product" button that opens a panel listing the six career pillars. */
export function ProductMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const close = () => setOpen(false)
  useDismiss(open, close, ref)

  return (
    <div ref={ref} className={s.productMenu}>
      <button
        type="button"
        className={s.productButton}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        Product
        <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} aria-hidden="true" />
      </button>
      <div id={panelId} className={s.megaPanel} hidden={!open}>
        <ul className={s.megaGrid}>
          {productLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={s.megaItem}
                style={{ "--tile": `var(--${item.tone})`, "--tile-ink": `var(--${item.tone}-ink)` } as CSSProperties}
                onClick={close}
              >
                <span className={s.megaIcon}>
                  <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>
                  <b>{item.label}</b>
                  <small>{item.body}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className={s.megaPromo}>
          <p className={s.mono}>Available now</p>
          <p className={s.megaPromoTitle}>Resume Studio</p>
          <p>Templates, live preview and a PDF ready to send.</p>
          <Link href="/signup" className={s.btnPrimary} onClick={close}>
            Build my resume
          </Link>
        </div>
      </div>
    </div>
  )
}

/** The landing-page section currently in the middle of the screen, by id, or null. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.replace("/#", "")))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return active
}

/** Links that highlight the section in view: in a rounded track, or with mono numbers. */
export function SpyLinks({ variant }: { variant: "segmented" | "numbered" }) {
  const active = useActiveSection()
  return (
    <div className={cn(s.links, variant === "segmented" ? s.segmented : s.numbered)}>
      {navLinks.map((link, index) => {
        const current = link.href === `/#${active}`
        return (
          <a
            key={link.label}
            href={link.href}
            className={cn(current && s.current)}
            aria-current={current ? "location" : undefined}
          >
            {variant === "numbered" && <span className={s.num}>{String(index + 1).padStart(2, "0")}</span>}
            {link.label}
          </a>
        )
      })}
    </div>
  )
}

/** "Menu" button that opens a full-screen menu, on every screen size. */
export function FullscreenMenu() {
  const ref = useRef<HTMLDialogElement>(null)

  function open() {
    ref.current?.showModal()
    document.documentElement.style.overflow = "hidden"
  }
  function close() {
    ref.current?.close()
  }

  return (
    <>
      <button type="button" className={s.menuPill} onClick={open} aria-haspopup="dialog">
        Menu
        <HugeiconsIcon icon={Menu01Icon} size={18} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        className={s.overlay}
        aria-label="Menu"
        onClose={() => {
          document.documentElement.style.overflow = ""
        }}
      >
        <div className={s.overlayInner}>
          <div className={s.overlayHead}>
            <span className={s.overlayLogo}>
              <Logo />
            </span>
            <button type="button" className={s.overlayClose} onClick={close} aria-label="Close menu">
              <HugeiconsIcon icon={Cancel01Icon} size={24} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
          <div className={s.overlayBody}>
            <ol className={s.overlayLinks}>
              {navLinks.map((link, index) => (
                <li key={link.label}>
                  <a href={link.href} onClick={close}>
                    <span className={s.num}>{String(index + 1).padStart(2, "0")}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ol>
            <div className={s.overlaySide}>
              <p className={s.mono}>The product</p>
              <ul className={s.overlayProduct}>
                {productLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} onClick={close}>
                      <b>{item.label}</b>
                      <small>{item.body}</small>
                    </a>
                  </li>
                ))}
              </ul>
              <div className={s.overlayActions}>
                <Link href="/login" className={s.btnGhostLight} onClick={close}>
                  Log in
                </Link>
                <Link href="/signup" className={s.btnPrimary} onClick={close}>
                  Get started
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
