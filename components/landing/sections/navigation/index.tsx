import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Home01Icon,
  Login01Icon,
  Route01Icon,
  Search01Icon,
  Tag01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"

import { navLinks } from "./links"
import { IndexMenu, PreviewMenu, SheetMenu, SidePanelMenu, TilesMenu } from "./big-menus"
import { FullscreenMenu, MobileMenu, ProductMenu, SpyLinks } from "./menus"
import s from "./navigation.module.css"

function HomeLogo() {
  return (
    <Link href="/" className={s.logo} aria-label="Skillie home">
      <Logo />
    </Link>
  )
}

function Links() {
  return (
    <div className={s.links}>
      {navLinks.map((link) => (
        <a key={link.label} href={link.href}>
          {link.label}
        </a>
      ))}
    </div>
  )
}

function Actions({ dark = false, login = true }: { dark?: boolean; login?: boolean }) {
  return (
    <div className={s.actions}>
      {login && (
        <Link href="/login" className={s.login}>
          Log in
        </Link>
      )}
      <Link href="/signup" className={s.btnPrimary}>
        Get started
      </Link>
      <MobileMenu dark={dark} />
    </div>
  )
}

/** V1 · Classic: sticky frosted bar, links left, actions right. */
export function NavClassic() {
  return (
    <header className={s.classic}>
      <nav className={cn(s.container, s.bar)} aria-label="Main">
        <HomeLogo />
        <Links />
        <Actions />
      </nav>
    </header>
  )
}

/** V2 · Search: adds a role search, after reference 1. */
export function NavSearch() {
  return (
    <header className={s.search}>
      <nav className={cn(s.container, s.bar)} aria-label="Main">
        <HomeLogo />
        <Links />
        <form className={s.searchForm} action="/signup" method="get" role="search">
          <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.8} aria-hidden="true" />
          <label htmlFor="nav-role" className="sr-only">
            Search a role or skill
          </label>
          <input id="nav-role" name="role" type="text" placeholder="Search a role or skill" autoComplete="off" />
        </form>
        <Actions />
      </nav>
    </header>
  )
}

/** V3 · Pill: a floating rounded bar over the page. */
export function NavPill() {
  return (
    <header className={s.pill}>
      <nav className={s.pillBar} aria-label="Main">
        <HomeLogo />
        <Links />
        <Actions login={false} />
      </nav>
    </header>
  )
}

/** V4 · Announcement + product menu: a news strip and a drop-down of the six pillars. */
export function NavMega() {
  return (
    <>
      <div className={s.announce}>
        <p className={cn(s.container, s.announceInner)}>
          <b>New</b>
          Career roadmaps are coming to Skillie.
          <Link href="/signup">
            Get early access
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
        </p>
      </div>
      <header className={s.mega}>
        <nav className={cn(s.container, s.bar)} aria-label="Main">
          <HomeLogo />
          <div className={s.links}>
            <ProductMenu />
            {navLinks
              .filter((link) => link.label !== "Product")
              .map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
          </div>
          <Actions />
        </nav>
      </header>
    </>
  )
}

/** V5 · Midnight: dark indigo bar for dark heroes, after reference 3's sidebar. */
export function NavMidnight() {
  return (
    <header className={s.midnight}>
      <nav className={cn(s.container, s.bar)} aria-label="Main">
        <HomeLogo />
        <Links />
        <Actions dark />
      </nav>
    </header>
  )
}

/** V6 · Centered: links split around a centered logo, editorial style. */
export function NavCentered() {
  const [left, right] = [navLinks.slice(0, 3), navLinks.slice(3)]
  return (
    <header className={s.centered}>
      <nav className={cn(s.container, s.centeredBar)} aria-label="Main">
        <div className={s.links}>
          {left.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <HomeLogo />
        <div className={s.centeredRight}>
          <div className={s.links}>
            {right.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <Actions />
        </div>
      </nav>
    </header>
  )
}

/** Logo, Get started and a Menu button: the bar shared by the big-menu versions. */
function MenuBar({ menu }: { menu: React.ReactNode }) {
  return (
    <header className={s.fullscreen}>
      <nav className={cn(s.container, s.bar)} aria-label="Main">
        <HomeLogo />
        <div className={s.fullscreenActions}>
          <Link href="/signup" className={s.btnPrimary}>
            Get started
          </Link>
          {menu}
        </div>
      </nav>
    </header>
  )
}

/** V7 · Full-screen menu: one Menu button on every screen size, opening a large overlay. */
export function NavFullscreen() {
  return <MenuBar menu={<FullscreenMenu />} />
}

/** V11 · Side panel: the menu slides in from the right as a tall white panel. */
export function NavSidePanel() {
  return <MenuBar menu={<SidePanelMenu />} />
}

/** V12 · Hover preview: light full-screen menu that previews the link you point at. */
export function NavPreview() {
  return <MenuBar menu={<PreviewMenu />} />
}

/** V13 · Tile grid: indigo full-screen menu with the six pillars as pastel tiles. */
export function NavTiles() {
  return <MenuBar menu={<TilesMenu />} />
}

/** V14 · Drop sheet: a large sheet drops from the top with link columns and a role search. */
export function NavSheet() {
  return <MenuBar menu={<SheetMenu />} />
}

/** V15 · Index: an editorial full-screen list of numbered links in ruled rows. */
export function NavIndex() {
  return <MenuBar menu={<IndexMenu />} />
}

/** V8 · Segmented: links in a rounded track that marks the section in view, after reference 2. */
export function NavSegmented() {
  return (
    <header className={s.classic}>
      <nav className={cn(s.container, s.bar, s.segmentedBar)} aria-label="Main">
        <HomeLogo />
        <SpyLinks variant="segmented" />
        <Actions />
      </nav>
    </header>
  )
}

/** V9 · Numbered: mono-numbered links and a reading-progress line, after reference 4. */
export function NavNumbered() {
  return (
    <header className={s.numberedHeader}>
      <nav className={cn(s.container, s.bar)} aria-label="Main">
        <HomeLogo />
        <SpyLinks variant="numbered" />
        <Actions />
      </nav>
      <span className={s.progress} aria-hidden="true" />
    </header>
  )
}

const tabs = [
  { label: "Home", href: "/", icon: Home01Icon },
  { label: "Roadmaps", href: "/#roadmap", icon: Route01Icon },
  { label: "For you", href: "/#who", icon: UserGroupIcon },
  { label: "Pricing", href: "/#pricing", icon: Tag01Icon },
  { label: "Log in", href: "/login", icon: Login01Icon },
]

/** V10 · App bar: a normal bar on desktop; on phones a bottom tab bar, after reference 1. */
export function NavAppBar() {
  return (
    <>
      <header className={s.classic}>
        <nav className={cn(s.container, s.bar)} aria-label="Main">
          <HomeLogo />
          <Links />
          <div className={s.appActions}>
            <Link href="/login" className={s.login}>
              Log in
            </Link>
            <Link href="/signup" className={s.btnPrimary}>
              Get started
            </Link>
          </div>
        </nav>
      </header>
      <nav className={s.tabBar} aria-label="Quick links">
        {tabs.map((tab) => (
          <Link key={tab.label} href={tab.href} className={s.tab}>
            <HugeiconsIcon icon={tab.icon} size={22} strokeWidth={1.8} aria-hidden="true" />
            {tab.label}
          </Link>
        ))}
      </nav>
    </>
  )
}

export const navigationVersions = [
  {
    id: "classic",
    name: "Classic",
    description: "Sticky frosted bar. Links on the left, Log in and Get started on the right. Quiet and familiar.",
    Component: NavClassic,
  },
  {
    id: "search",
    name: "Search",
    description: "Adds a role search to the bar, like reference 1, so visitors can start from the job they want.",
    Component: NavSearch,
  },
  {
    id: "pill",
    name: "Pill",
    description: "A floating rounded bar that sits over the hero. Lighter and more modern; one call to action.",
    Component: NavPill,
  },
  {
    id: "mega",
    name: "Announcement + product menu",
    description: "A news strip on top and a Product drop-down that lists the six career pillars with a Resume Studio promo.",
    Component: NavMega,
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Dark indigo bar with a white logo, for pages that open on a dark hero.",
    Component: NavMidnight,
    dark: true,
  },
  {
    id: "centered",
    name: "Centered logo",
    description: "Links split either side of a centered logo. Editorial and balanced; suits the serif headings.",
    Component: NavCentered,
  },
  {
    id: "fullscreen",
    name: "Full-screen menu",
    description: "Just the logo, Get started and a Menu button, on every screen size. The menu opens a large overlay with numbered links and the six pillars.",
    Component: NavFullscreen,
  },
  {
    id: "segmented",
    name: "Segmented",
    description: "Links sit in a rounded track, like reference 2's Files / Videos / Audio toggle. The section you're scrolled to is highlighted.",
    Component: NavSegmented,
  },
  {
    id: "numbered",
    name: "Numbered + progress",
    description: "Mono-numbered links that match the section markers, like reference 4, and a line along the bottom that fills as you scroll.",
    Component: NavNumbered,
  },
  {
    id: "app",
    name: "App bar",
    description: "A normal bar on desktop. On phones the links move to a bottom tab bar with icons, like reference 1's mobile screens.",
    Component: NavAppBar,
  },
  {
    id: "side-panel",
    name: "Big menu · Side panel",
    description: "The V7 bar, but the menu slides in from the right as a tall white panel over a dimmed page: big serif links, the six pillars, Log in and Get started.",
    Component: NavSidePanel,
  },
  {
    id: "preview",
    name: "Big menu · Hover preview",
    description: "A light lavender full-screen menu. Point at a link and a card on the right previews that section with its key points.",
    Component: NavPreview,
  },
  {
    id: "tiles",
    name: "Big menu · Tile grid",
    description: "An indigo full-screen menu. Page links as pills on top, the six pillars as large pastel tiles, and a Resume Studio note at the bottom.",
    Component: NavTiles,
  },
  {
    id: "sheet",
    name: "Big menu · Drop sheet",
    description: "A large white sheet drops from the top: links, the six pillars, and a \"Which job do you want?\" search to start from.",
    Component: NavSheet,
  },
  {
    id: "index",
    name: "Big menu · Index",
    description: "An editorial full-screen list: huge numbered links in ruled rows, each with a one-line description and an arrow.",
    Component: NavIndex,
  },
] as const

export type NavigationVersion = (typeof navigationVersions)[number]["id"]

/** The site navigation in one of its versions. */
export function Navigation({ version = "classic" }: { version?: NavigationVersion }) {
  const { Component } = navigationVersions.find((item) => item.id === version) ?? navigationVersions[0]
  return <Component />
}
