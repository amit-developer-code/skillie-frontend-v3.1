import type { ReactNode } from "react"
import Link from "next/link"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  Add01Icon,
  ArrowRight01Icon,
  BookOpen01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  ChampionIcon,
  Clock01Icon,
  Coins01Icon,
  Compass01Icon,
  File01Icon,
  FireIcon,
  Link01Icon,
  Menu01Icon,
  Mic01Icon,
  Route01Icon,
  Shield01Icon,
  SourceCodeIcon,
  SparklesIcon,
  Tick02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"

import { PREMIUM_PRICE } from "./data"
import { Planner } from "./planner"
import { Receipts } from "./receipts"
import { RolePicker } from "./role-picker"
import s from "./v2.module.css"

export type Color = "lime" | "pink" | "orange" | "sky" | "violet" | "yellow"

export function Icon({ icon, size = 20 }: { icon: IconSvgElement; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={2} aria-hidden="true" />
}

export function Soon({ children = "Soon" }: { children?: string }) {
  return (
    <span className={s.soon}>
      <Icon icon={Clock01Icon} size={13} />
      {children}
    </span>
  )
}

export function Eyebrow({ children, color = "yellow" }: { children: string; color?: Color }) {
  return <p className={cn(s.eyebrow, s[`bg_${color}`])}>{children}</p>
}

/* Navigation */

export type NavLink = { label: string; href: string }

const links: NavLink[] = [
  { label: "How it works", href: "#answers" },
  { label: "Receipts", href: "#receipts" },
  { label: "Roadmaps", href: "#roadmap" },
  { label: "Level up", href: "#game" },
  { label: "Pricing", href: "#pricing" },
]

export function Nav({ items = links, home = "/landing" }: { items?: NavLink[]; home?: string }) {
  return (
    <header className={s.nav}>
      <div className={s.navInner}>
        <Link href={home} className={s.navLogo} aria-label="Skillie home">
          <Logo className="h-9" />
        </Link>
        <nav className={s.navLinks} aria-label="Main">
          {items.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className={s.navActions}>
          <Link href="/login" className={s.navLogin}>
            Log in
          </Link>
          <Link href="/signup" className={s.btnSmall}>
            Start free
          </Link>
          <details className={s.navMenu}>
            <summary aria-label="Menu">
              <Icon icon={Menu01Icon} size={22} />
            </summary>
            <div className={s.navSheet}>
              {items.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <Link href="/login">Log in</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}

/* Hero */

export function Hero() {
  return (
    <section className={s.hero}>
      <div className={cn(s.wrap, s.heroGrid)}>
        <div className={s.heroText}>
          <p className={s.pill}>
            <span className={s.pillDot} aria-hidden="true" />
            Early access · Resume Studio is live
          </p>
          <h1 className={s.h1}>
            <span>Pick a job.</span>
            <span>
              <mark className={s.markLime}>Close the gap.</mark>
            </span>
            <span>
              <mark className={s.markPink}>Prove it.</mark>
            </span>
          </h1>
          <p className={s.heroLead}>
            Skillie shows you which skills your dream role needs, which ones you&apos;re missing, and how to
            turn what you learn into proof a recruiter can actually check.
          </p>
          <form action="/signup" className={s.search}>
            <label htmlFor="hero-role" className={s.srOnly}>
              Which job do you want?
            </label>
            <input id="hero-role" name="role" placeholder="I want to be a…" autoComplete="off" />
            <button type="submit" className={s.btn}>
              Show my gap <Icon icon={ArrowRight01Icon} size={18} />
            </button>
          </form>
          <p className={s.heroNote}>
            <Icon icon={Tick02Icon} size={16} /> Free to start
            <Icon icon={Tick02Icon} size={16} /> No job promises, just real progress
          </p>
        </div>

        <div className={s.heroArt}>
          <span className={cn(s.sticker, s.stickerA)}>₹0 to start</span>
          <span className={cn(s.sticker, s.stickerB)}>receipts &gt; vibes</span>
          <RolePicker />
        </div>
      </div>
    </section>
  )
}

/* Marquee */

export function Marquee() {
  const words = ["Learn", "Practice", "Compete", "Improve", "Repeat"]
  const row = [...words, ...words]
  return (
    <div className={s.marquee} aria-label="Learn. Practice. Compete. Improve. Repeat.">
      <div className={s.marqueeTrack} aria-hidden="true">
        {[...row, ...row].map((word, index) => (
          <span key={index}>
            {word}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

/* Problem */

const pains = [
  { text: "A 200-hour course playlist. 12% watched.", color: "yellow" },
  { text: "Six certificates nobody has asked to see.", color: "sky" },
  { text: "Resume skill: “Proficient in MS Office”.", color: "pink" },
] as const

export function Problem() {
  return (
    <section className={s.section}>
      <div className={cn(s.wrap, s.problem)}>
        <div className={s.reveal}>
          <Eyebrow color="orange">Sound familiar?</Eyebrow>
          <h2 className={s.h2}>
            Learning isn&apos;t the problem. <mark className={s.markOrange}>Proving it is.</mark>
          </h2>
          <p className={s.lead}>
            Tutorials teach you things. Nobody tells you which things your target job actually needs, or
            how to show you can do them. That gap is what Skillie is for.
          </p>
        </div>
        <ul className={s.pains}>
          {pains.map((pain, index) => (
            <li key={pain.text} className={cn(s.note, s[`bg_${pain.color}`], s.reveal)} style={{ "--tilt": `${[-3, 2, -1.5][index]}deg` } as React.CSSProperties}>
              <span className={s.noteX} aria-hidden="true">
                <Icon icon={Cancel01Icon} size={16} />
              </span>
              <s>{pain.text}</s>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* Six answers */

const answers: { q: string; a: string; icon: IconSvgElement; color: Color; live?: boolean }[] = [
  { q: "What do I learn?", a: "The skills your target role needs, and the ones you're missing.", icon: Compass01Icon, color: "lime" },
  { q: "Where do I learn it?", a: "Curated courses, docs and practice sites. Each one labelled free or paid.", icon: BookOpen01Icon, color: "sky" },
  { q: "In what order?", a: "A roadmap that fits your week and replans when life happens.", icon: Route01Icon, color: "yellow" },
  { q: "How do I prove it?", a: "Practice, projects and tests that count as real evidence.", icon: SourceCodeIcon, color: "pink" },
  { q: "How do I show it?", a: "A resume, portfolio and Skill Passport built from that evidence.", icon: File01Icon, color: "violet", live: true },
  { q: "How do I prep?", a: "Mock interviews now, job applications later.", icon: Mic01Icon, color: "orange" },
]

export function Answers() {
  return (
    <section id="answers" className={cn(s.section, s.sectionWhite)}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="lime">How it works</Eyebrow>
            <h2 className={s.h2}>
              Six questions. <mark className={s.markLime}>One place</mark> that answers them.
            </h2>
          </div>
          <p className={s.lead}>
            Not another course catalogue or job board. Skillie walks you from “I want this job” to “I can
            prove I&apos;m ready for it”.
          </p>
        </div>
        <ol className={s.answers}>
          {answers.map((item, index) => (
            <li key={item.q} className={cn(s.answer, s.reveal)}>
              <div className={s.answerTop}>
                <span className={cn(s.answerIcon, s[`bg_${item.color}`])}>
                  <Icon icon={item.icon} size={22} />
                </span>
                <span className={s.answerNum}>0{index + 1}</span>
              </div>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
              {item.live ? <span className={s.live}>Resume: live now</span> : <Soon />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* Receipts */

export function Evidence() {
  return (
    <section id="receipts" className={s.section}>
      <div className={cn(s.wrap, s.split)}>
        <div className={s.reveal}>
          <Eyebrow color="pink">Evidence over claims</Eyebrow>
          <h2 className={s.h2}>
            Receipts <mark className={s.markPink}>&gt; vibes.</mark>
          </h2>
          <p className={s.lead}>
            Every skill on Skillie carries a label that says how you proved it. Flip the card to see the
            difference.
          </p>
          <ul className={s.legend}>
            <li>
              <b className={s.bg_lime}>Assessed</b> you passed a test for it
            </li>
            <li>
              <b className={s.bg_sky}>Shown in a project</b> it&apos;s in something you built
            </li>
            <li>
              <b className={s.bg_yellow}>Self-declared</b> you say so, for now
            </li>
            <li>
              <b className={s.bg_pink}>Missing evidence</b> your next thing to prove
            </li>
          </ul>
          <p className={s.honest}>
            <Icon icon={Shield01Icon} size={18} />
            No “chance of getting hired” score. Ever. Just what you can prove and what&apos;s missing.
          </p>
        </div>
        <div className={s.reveal}>
          <Receipts />
        </div>
      </div>
    </section>
  )
}

/* Roadmap */

const resources = [
  { name: "MDN: JavaScript guide", type: "Docs", price: "Free" },
  { name: "freeCodeCamp: JS algorithms", type: "Practice", price: "Free" },
  { name: "Complete JavaScript course", type: "Video course", price: "₹449" },
]

export function Roadmap() {
  return (
    <section id="roadmap" className={cn(s.section, s.sectionWhite)}>
      <div className={cn(s.wrap, s.split, s.splitFlip)}>
        <div className={s.reveal}>
          <Eyebrow color="sky">Roadmaps · coming soon</Eyebrow>
          <h2 className={s.h2}>
            A roadmap that fits your week <mark className={s.markSky}>(and your exams).</mark>
          </h2>
          <p className={s.lead}>
            Tell Skillie how much time you&apos;ve got. It puts the skills in the right order, picks the
            resources, and replans when you fall behind or race ahead. Drag the slider.
          </p>
          <ul className={s.resources}>
            {resources.map((item) => (
              <li key={item.name}>
                <span>
                  <b>{item.name}</b>
                  <small>{item.type}</small>
                </span>
                <em className={item.price === "Free" ? s.free : s.paid}>{item.price}</em>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.reveal}>
          <Planner />
        </div>
      </div>
    </section>
  )
}

/* Tools */

const soonTools = [
  { name: "Portfolio", body: "Your projects with links, write-ups and reviews.", icon: Link01Icon, color: "sky" },
  { name: "Skill Passport", body: "One shareable link with every skill and its evidence.", icon: Shield01Icon, color: "lime" },
  { name: "Mock interviews", body: "Technical, HR and behavioural rounds with feedback.", icon: Mic01Icon, color: "orange" },
  { name: "Application tracker", body: "Every job you applied to, every follow-up.", icon: Briefcase01Icon, color: "pink" },
] as const

/** `note` (optional) is shown under the intro; the home page uses it to carry its sample story. */
export function Tools({ note }: { note?: ReactNode } = {}) {
  return (
    <section id="tools" className={s.section}>
      <div className={s.wrap}>
        <div className={cn(s.studio, s.reveal)}>
          <div className={s.studioText}>
            <span className={s.live}>Live now</span>
            <h2 className={s.h2}>
              Resume Studio is live. <mark className={s.markYellow}>Go build one.</mark>
            </h2>
            <p className={s.lead}>
              Clean templates, a live preview and a PDF ready to send. Suggestions improve your words. They
              never invent experience.
            </p>
            {note}
            <ul className={s.ticks}>
              {["Start from your profile, a blank page or an old resume", "Tailor a copy for every role", "Download an A4 PDF"].map((item) => (
                <li key={item}>
                  <Icon icon={Tick02Icon} size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/signup" className={s.btnDark}>
              Try Resume Studio, free <Icon icon={ArrowRight01Icon} size={18} />
            </Link>
          </div>
          <div className={s.resume} aria-label="Sample resume">
            <span className={s.sample}>Sample</span>
            <div className={s.resumeHead}>
              <span className={s.resumeAvatar} aria-hidden="true">
                AK
              </span>
              <div>
                <b>Aisha Khan</b>
                <small>Frontend developer · Pune</small>
              </div>
            </div>
            <p className={s.resumeLabel}>Projects</p>
            <div className={s.resumeItem}>
              <b>Budget tracker app</b>
              <small>React, Chart.js · 1.2k monthly visitors</small>
            </div>
            <div className={s.resumeItem}>
              <b>College fest website</b>
              <small>Next.js · built for 3,000+ attendees</small>
            </div>
            <p className={s.resumeLabel}>Skills</p>
            <div className={s.resumeChips}>
              <span>React ✓</span>
              <span>JavaScript ✓</span>
              <span>CSS ✓</span>
              <span>Git</span>
            </div>
            <div className={s.suggest}>
              <Icon icon={SparklesIcon} size={16} />
              <span>
                <s>Worked on website</s> → Built the fest site in Next.js for 3,000+ attendees
              </span>
            </div>
          </div>
        </div>

        <ul className={s.soonTools}>
          {soonTools.map((tool) => (
            <li key={tool.name} className={s.reveal}>
              <span className={cn(s.answerIcon, s[`bg_${tool.color}`])}>
                <Icon icon={tool.icon} size={20} />
              </span>
              <div>
                <h3>{tool.name}</h3>
                <p>{tool.body}</p>
              </div>
              <Soon />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* Game layer */

const clans = [
  { name: "Chai & Code", xp: "18,240", you: false },
  { name: "Night Owls", xp: "16,905", you: true },
  { name: "Ctrl+Alt+Elite", xp: "15,310", you: false },
]

const streak = [1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1]

/** `note` and `quest` (optional) let a page tie the sample tiles to its own story. */
export function Game({
  note,
  quest = { title: "Finish the array-methods practice set", meta: "+40 XP · 2 of 3 done" },
}: { note?: ReactNode; quest?: { title: string; meta: string } } = {}) {
  return (
    <section id="game" className={s.game}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="lime">Learn. Practice. Compete. Improve. Repeat.</Eyebrow>
            <h2 className={cn(s.h2, s.h2Light)}>
              Level up. <mark className={s.markLime}>For real.</mark>
            </h2>
          </div>
          <div className={s.gameLead}>
            <p>
              XP, streaks, quests, coins and clans. Come back for the game, leave with skills. Rewards only
              come from real progress.
            </p>
            <Soon>The game layer is coming soon</Soon>
          </div>
          {note}
        </div>

        <div className={s.bento}>
          <div className={cn(s.tile, s.tileXp, s.reveal)}>
            <div className={s.tileHead}>
              <Icon icon={ChampionIcon} size={22} />
              <span>XP and levels</span>
            </div>
            <p className={s.level}>
              Lvl 4 <span>Builder</span>
            </p>
            <div className={s.xpBar} role="img" aria-label="620 of 1,000 XP to level 5">
              <i style={{ width: "62%" }} />
            </div>
            <small>620 / 1,000 XP to Lvl 5 · Explorer → Builder → Pro → Master</small>
          </div>

          <div className={cn(s.tile, s.tileStreak, s.reveal)}>
            <div className={s.tileHead}>
              <Icon icon={FireIcon} size={22} />
              <span>Streaks</span>
            </div>
            <p className={s.level}>12 days</p>
            <ol className={s.streak} aria-label="Last 14 days: 12 active, 2 rest days">
              {streak.map((on, index) => (
                <li key={index} className={on ? s.streakOn : undefined} />
              ))}
            </ol>
            <small>Rest days don&apos;t break it. Burnout isn&apos;t a feature.</small>
          </div>

          <div className={cn(s.tile, s.tileCoins, s.reveal)}>
            <div className={s.tileHead}>
              <Icon icon={Coins01Icon} size={22} />
              <span>Skillie Coins</span>
            </div>
            <p className={s.level}>240</p>
            <small>Earned for real work. Spend on extra tests, practice packs and themes.</small>
          </div>

          <div className={cn(s.tile, s.tileClans, s.reveal)}>
            <div className={s.tileHead}>
              <Icon icon={UserGroupIcon} size={22} />
              <span>Clans · this week</span>
            </div>
            <ol className={s.board}>
              {clans.map((clan, index) => (
                <li key={clan.name} className={clan.you ? s.boardYou : undefined}>
                  <span>#{index + 1}</span>
                  <b>
                    {clan.name}
                    {clan.you && <em>your clan</em>}
                  </b>
                  <small>{clan.xp} XP</small>
                </li>
              ))}
            </ol>
          </div>

          <div className={cn(s.tile, s.tileQuest, s.reveal)}>
            <div className={s.tileHead}>
              <Icon icon={Route01Icon} size={22} />
              <span>This week&apos;s quest</span>
            </div>
            <b className={s.quest}>{quest.title}</b>
            <small>{quest.meta}</small>
          </div>
        </div>

        <ul className={s.rules}>
          {["Can't buy XP", "Can't buy rank", "Coins don't cash out", "Zero pay-to-win"].map((rule) => (
            <li key={rule}>
              <Icon icon={Cancel01Icon} size={16} />
              {rule}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* Who */

const people: { who: string; quote: string; color: Color }[] = [
  { who: "Final-year student", quote: "Placements in six months and no idea what to learn first.", color: "lime" },
  { who: "Fresh graduate", quote: "Degree done. Callbacks: zero.", color: "pink" },
  { who: "Career switcher", quote: "Mechanical engineer, trying to get into data.", color: "sky" },
  { who: "Self-taught learner", quote: "A hundred tutorials in. Nothing to show for it.", color: "yellow" },
  { who: "Early-career pro", quote: "First job sorted. Already eyeing the next one.", color: "orange" },
  { who: "Returning learner", quote: "Took a break. Not sure what's changed.", color: "violet" },
]

/** `note` (optional) goes under the intro; `flag` puts a sticker on one person's card. */
export function Who({ note, flag }: { note?: ReactNode; flag?: { who: string; label: string } } = {}) {
  return (
    <section id="who" className={cn(s.section, s.sectionWhite)}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="sky">Who it&apos;s for</Eyebrow>
            <h2 className={s.h2}>
              Is this <mark className={s.markSky}>you?</mark>
            </h2>
          </div>
          <p className={s.lead}>Skillie starts from what you already know. Nobody begins at zero.</p>
          {note}
        </div>
        <ul className={s.people}>
          {people.map((person, index) => (
            <li
              key={person.who}
              className={cn(s.person, s[`bg_${person.color}`], s.reveal)}
              style={{ "--tilt": `${[-1.5, 1, -1, 1.5, -1, 1][index]}deg` } as React.CSSProperties}
            >
              {flag?.who === person.who && <em className={s.personFlag}>{flag.label}</em>}
              <p>“{person.quote}”</p>
              <span>{person.who}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* Pricing */

const freeItems = ["Account, profile and Resume Studio", "Career explorer and goals", "Skill gap and roadmaps", "Foundational tests", "XP, streaks and earned coins"]
const premiumItems = ["Everything in Free", "Bigger test and mock-test library", "Deeper analytics", "More mock interviews", "Advanced resume tools and job matching"]

/** `note` (optional) goes under the intro. */
export function Pricing({ note }: { note?: ReactNode } = {}) {
  return (
    <section id="pricing" className={s.section}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="yellow">Pricing</Eyebrow>
            <h2 className={s.h2}>
              Core learning is <mark className={s.markYellow}>free. Forever.</mark>
            </h2>
          </div>
          <p className={s.lead}>Premium adds depth, not shortcuts. Paying never buys XP, rank or a better score.</p>
          {note}
        </div>
        <div className={s.plans}>
          <article className={cn(s.plan, s.reveal)}>
            <h3>Free</h3>
            <p className={s.price}>
              ₹0<small>/forever</small>
            </p>
            <ul className={s.ticks}>
              {freeItems.map((item) => (
                <li key={item}>
                  <Icon icon={Tick02Icon} size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/signup" className={s.btnGhost}>
              Start free
            </Link>
          </article>
          <article className={cn(s.plan, s.planHot, s.reveal)}>
            <div className={s.planTop}>
              <h3>Premium</h3>
              <Soon>Coming soon</Soon>
            </div>
            <p className={s.price}>
              {PREMIUM_PRICE}
              <small>/month</small>
            </p>
            <ul className={s.ticks}>
              {premiumItems.map((item) => (
                <li key={item}>
                  <Icon icon={Tick02Icon} size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/signup" className={s.btnDark}>
              Start free, upgrade later
            </Link>
          </article>
        </div>
      </div>
    </section>
  )
}

/* FAQ */

const faqs = [
  { q: "Is it actually free?", a: "Yes. Core learning stays free: your profile, Resume Studio, roadmaps, resources and foundational tests. Premium adds extras like more tests, deeper analytics and more mock interviews." },
  { q: "Will Skillie get me a job?", a: "No one honest can promise that, and we won't. Skillie helps you learn the right things and prove them, which makes you a much stronger candidate." },
  { q: "What's live right now?", a: "Accounts, your profile and Resume Studio. Roadmaps, tests, practice, the Skill Passport and the game layer are being built. Sign up and you'll get them as they land." },
  { q: "Do you make the courses?", a: "Mostly no. We curate the best courses, docs and practice sites out there, and label each one free or paid, with its level and length." },
  { q: "How do you measure if I'm ready?", a: "From evidence: tests, projects, interview practice, your resume and portfolio. You always see what counts and what's missing." },
  { q: "Can I buy XP, coins or rank?", a: "Nope. Rewards only come from real progress, and Skillie Coins can't be cashed out." },
]

export function Faq() {
  return (
    <section id="faq" className={cn(s.section, s.sectionWhite)}>
      <div className={cn(s.wrap, s.faq)}>
        <div className={s.reveal}>
          <Eyebrow color="pink">FAQ</Eyebrow>
          <h2 className={s.h2}>
            Fair <mark className={s.markPink}>questions.</mark>
          </h2>
        </div>
        <div className={s.faqList}>
          {faqs.map((faq, index) => (
            <details key={faq.q} className={s.faqItem} open={index === 0}>
              <summary>
                {faq.q}
                <span aria-hidden="true">
                  <Icon icon={Add01Icon} size={18} />
                </span>
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Final call to action and footer */

/** `note` (optional) sits above the button. */
export function Cta({ note }: { note?: ReactNode } = {}) {
  return (
    <section className={s.ctaWrap}>
      <div className={s.wrap}>
        <div className={cn(s.cta, s.reveal)}>
          <h2 className={s.ctaTitle}>
            Your skills.
            <br />
            Your story.
            <br />
            <mark className={s.markLime}>Your next step.</mark>
          </h2>
          <div className={s.ctaSide}>
            <p>Pick a role and see your gap in a few minutes. Free.</p>
            {note}
            <Link href="/signup" className={s.btnBig}>
              Choose your target role <Icon icon={ArrowRight01Icon} size={20} />
            </Link>
            <div className={s.ctaRoles}>
              {["Frontend developer", "Data analyst", "UI/UX designer"].map((role) => (
                <Link key={role} href={`/signup?role=${encodeURIComponent(role)}`}>
                  {role}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const footerCols = [
  { title: "Product", links: [{ label: "How it works", href: "HOW" }, { label: "Roadmaps", href: "#roadmap" }, { label: "Resume Studio", href: "/signup" }, { label: "Pricing", href: "#pricing" }] },
  { title: "Community", links: [{ label: "Clans" }, { label: "Skill Battles" }, { label: "Leaderboards" }] },
  { title: "Account", links: [{ label: "Sign up", href: "/signup" }, { label: "Log in", href: "/login" }] },
]

export function Footer({ howHref = "#answers" }: { howHref?: string }) {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <div className={s.footerGrid}>
          <div>
            <p className={s.footerBig}>skillie</p>
            <p className={s.footerLine}>Career prep that turns learning into proof.</p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title} className={s.footerCol}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) =>
                  "href" in link && link.href ? (
                    <li key={link.label}>
                      <Link href={link.href === "HOW" ? howHref : link.href}>{link.label}</Link>
                    </li>
                  ) : (
                    <li key={link.label} className={s.footerSoon}>
                      {link.label} <small>soon</small>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className={s.footerBottom}>
          <span>© 2026 Skillie</span>
          <span>Learn. Practice. Compete. Improve. Repeat.</span>
        </div>
      </div>
    </footer>
  )
}

/** The redesigned landing page: loud, graphic, for Gen Z learners in India. */
export function LandingV2() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Problem />
        <Answers />
        <Evidence />
        <Roadmap />
        <Tools />
        <Game />
        <Who />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
