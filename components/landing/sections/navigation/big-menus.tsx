"use client"

import { useRef, useState, type CSSProperties, type ReactNode } from "react"
import Link from "next/link"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  BookOpen01Icon,
  Cancel01Icon,
  CheckmarkBadge01Icon,
  Menu01Icon,
  Route01Icon,
  Search01Icon,
  Tag01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"

import m from "./big-menus.module.css"
import { linkDetails, navLinks, productLinks } from "./links"

function Icon({ icon, size = 20 }: { icon: IconSvgElement; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} aria-hidden="true" />
}

function pad(index: number) {
  return String(index + 1).padStart(2, "0")
}

function tone(name: string) {
  return { "--tile": `var(--${name})`, "--tile-ink": `var(--${name}-ink)` } as CSSProperties
}

/**
 * A "Menu" button and a modal <dialog> for a big menu. The dialog gives focus
 * handling and Escape for free; page scroll is locked while it is open.
 */
function BigMenu({
  label = "Menu",
  dialogClassName,
  children,
}: {
  label?: string
  dialogClassName: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        className={m.trigger}
        aria-haspopup="dialog"
        onClick={() => {
          ref.current?.showModal()
          document.documentElement.style.overflow = "hidden"
        }}
      >
        {label}
        <Icon icon={Menu01Icon} size={18} />
      </button>
      <dialog
        ref={ref}
        className={dialogClassName}
        aria-label="Menu"
        onClose={() => {
          document.documentElement.style.overflow = ""
        }}
        onClick={(event) => {
          // Close on a backdrop click (the dialog itself) and when a link inside is followed.
          const target = event.target as Element
          if (target === event.currentTarget || target.closest("a")) event.currentTarget.close()
        }}
      >
        {children}
      </dialog>
    </>
  )
}

/** Closes the surrounding <dialog> natively. */
function CloseButton({ light = false }: { light?: boolean }) {
  return (
    <form method="dialog">
      <button type="submit" className={cn(m.close, light && m.closeLight)} aria-label="Close menu">
        <Icon icon={Cancel01Icon} size={22} />
      </button>
    </form>
  )
}

function StartButtons({ light = false }: { light?: boolean }) {
  return (
    <div className={m.startButtons}>
      <Link href="/login" className={light ? m.btnGhostLight : m.btnSecondary}>
        Log in
      </Link>
      <Link href="/signup" className={light ? m.btnLight : m.btnPrimary}>
        Get started
        <Icon icon={ArrowUpRight01Icon} size={16} />
      </Link>
    </div>
  )
}

/** V11 · Side panel: a tall white panel slides in from the right over a dimmed page. */
export function SidePanelMenu() {
  return (
    <BigMenu dialogClassName={m.panel}>
        <div className={m.panelInner}>
          <div className={m.panelHead}>
            <span className={m.mono}>Menu</span>
            <CloseButton />
          </div>
          <ol className={m.panelLinks}>
            {navLinks.map((link, index) => (
              <li key={link.label}>
                <a href={link.href}>
                  <span className={m.num}>{pad(index)}</span>
                  {link.label}
                  <Icon icon={ArrowRight01Icon} size={22} />
                </a>
              </li>
            ))}
          </ol>
          <p className={m.mono}>The product</p>
          <ul className={m.panelProduct}>
            {productLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} style={tone(item.tone)}>
                  <span className={m.chipIcon}>
                    <Icon icon={item.icon} size={18} />
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <StartButtons />
        </div>
    </BigMenu>
  )
}

const previews: Record<string, { icon: IconSvgElement; chips: string[] }> = {
  "How it works": { icon: Route01Icon, chips: ["Choose a role", "See the gap", "Follow the plan", "Prove it", "Get ready"] },
  Product: { icon: CheckmarkBadge01Icon, chips: productLinks.map((item) => item.label) },
  Roadmaps: { icon: BookOpen01Icon, chips: ["In the right order", "Fits your week", "Free and paid resources", "Ends in proof"] },
  "Who it's for": { icon: UserGroupIcon, chips: ["Students", "Career switchers", "Early-career", "Self-taught", "Returning"] },
  Pricing: { icon: Tag01Icon, chips: ["Free: ₹0 forever", "Premium: [YOUR PRICE] / month"] },
}

/** V12 · Hover preview: light full-screen menu; the link you point at shows a preview card. */
export function PreviewMenu() {
  const [hovered, setHovered] = useState(0)
  const link = navLinks[hovered]
  const preview = previews[link.label]

  return (
    <BigMenu dialogClassName={m.preview}>
        <div className={m.fullInner}>
          <div className={m.fullHead}>
            <span className={m.logo}>
              <Logo />
            </span>
            <CloseButton />
          </div>
          <div className={m.previewBody}>
            <ol className={m.previewLinks}>
              {navLinks.map((item, index) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                   
                    onPointerEnter={() => setHovered(index)}
                    onFocus={() => setHovered(index)}
                    className={cn(index === hovered && m.previewActive)}
                  >
                    <span className={m.num}>{pad(index)}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
            <div className={m.previewCard} aria-live="polite">
              <span className={m.previewIcon}>
                <Icon icon={preview.icon} size={26} />
              </span>
              <p className={m.mono}>
                {pad(hovered)} · {link.label}
              </p>
              <p className={m.previewText}>{linkDetails[link.label]}</p>
              <ul className={m.previewChips}>
                {preview.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
              <a href={link.href} className={m.previewGo}>
                Go to {link.label.toLowerCase()}
                <Icon icon={ArrowRight01Icon} size={18} />
              </a>
            </div>
          </div>
          <StartButtons />
        </div>
    </BigMenu>
  )
}

/** V13 · Tile grid: an indigo full-screen menu with the six pillars as big pastel tiles. */
export function TilesMenu() {
  return (
    <BigMenu dialogClassName={m.tiles}>
        <div className={m.fullInner}>
          <div className={m.fullHead}>
            <span className={cn(m.logo, m.logoWhite)}>
              <Logo />
            </span>
            <CloseButton light />
          </div>
          <ul className={m.tilesLinks}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className={m.tileGrid}>
            {productLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={m.tile} style={tone(item.tone)}>
                  <span className={m.tileIcon}>
                    <Icon icon={item.icon} size={24} />
                  </span>
                  <span className={m.tileTitle}>{item.label}</span>
                  <span className={m.tileBody}>{item.body}</span>
                  <span className={m.tileArrow}>
                    <Icon icon={ArrowUpRight01Icon} size={20} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className={m.tilesFoot}>
            <p>
              <b>Resume Studio is live.</b> Build a resume today while roadmaps are on the way.
            </p>
            <StartButtons light />
          </div>
        </div>
    </BigMenu>
  )
}

/** V14 · Drop sheet: a large sheet drops from the top with link columns and a role search. */
export function SheetMenu() {
  return (
    <BigMenu dialogClassName={m.sheet}>
        <div className={m.sheetPanel}>
          <div className={m.sheetHead}>
            <span className={m.logo}>
              <Logo />
            </span>
            <CloseButton />
          </div>
          <div className={m.sheetBody}>
            <div>
              <p className={m.mono}>Explore</p>
              <ul className={m.sheetLinks}>
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={m.mono}>The product</p>
              <ul className={m.sheetProduct}>
                {productLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} style={tone(item.tone)}>
                      <span className={m.chipIcon}>
                        <Icon icon={item.icon} size={18} />
                      </span>
                      <span>
                        <b>{item.label}</b>
                        <small>{item.body}</small>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className={m.sheetStart}>
              <p className={m.mono}>Start here</p>
              <p className={m.sheetTitle}>Which job do you want?</p>
              <form className={m.sheetSearch} action="/signup" method="get" role="search">
                <Icon icon={Search01Icon} size={18} />
                <label htmlFor="sheet-role" className="sr-only">
                  Which job do you want?
                </label>
                <input id="sheet-role" name="role" type="text" placeholder="e.g. Data analyst" autoComplete="off" />
                <button type="submit" className={m.btnPrimary}>
                  Go
                </button>
              </form>
              <p className={m.sheetTry}>
                Try:
                <Link href="/signup?role=Frontend+developer">
                  Frontend developer
                </Link>
                <Link href="/signup?role=UI%2FUX+designer">
                  UI/UX designer
                </Link>
              </p>
              <Link href="/login" className={m.sheetLogin}>
                Already have an account? Log in
              </Link>
            </div>
          </div>
        </div>
    </BigMenu>
  )
}

/** V15 · Index: an editorial list of huge links in ruled rows, each with a number and a line. */
export function IndexMenu() {
  return (
    <BigMenu dialogClassName={m.index}>
        <div className={m.fullInner}>
          <div className={m.fullHead}>
            <span className={m.logo}>
              <Logo />
            </span>
            <CloseButton />
          </div>
          <ol className={m.indexList}>
            {navLinks.map((link, index) => (
              <li key={link.label}>
                <a href={link.href}>
                  <span className={m.num}>{pad(index)}</span>
                  <span className={m.indexTitle}>{link.label}</span>
                  <span className={m.indexText}>{linkDetails[link.label]}</span>
                  <span className={m.indexArrow}>
                    <Icon icon={ArrowUpRight01Icon} size={28} />
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div className={m.indexFoot}>
            <span>© 2026 Skillie · Your skills. Your story. Your next step.</span>
            <StartButtons />
          </div>
        </div>
    </BigMenu>
  )
}
