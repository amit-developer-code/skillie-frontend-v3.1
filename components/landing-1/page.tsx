import Link from "next/link"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  Add01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  BookOpen01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  CheckmarkBadge01Icon,
  Compass01Icon,
  File01Icon,
  Folder01Icon,
  Mic01Icon,
  Quiz01Icon,
  Route01Icon,
  Search01Icon,
  Shield01Icon,
  SourceCodeIcon,
  Target02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { LogoWordmark } from "@/components/logo-wordmark"
import {
  Cta,
  Eyebrow,
  Game,
  Marquee,
  Nav,
  Pricing,
  Soon,
  Tools,
  Who,
  type Color,
  type NavLink,
} from "@/components/landing-v2/page"
import { Planner, type Stage } from "@/components/landing-v2/planner"
import { Receipts, type Claim, type ReceiptRow } from "@/components/landing-v2/receipts"
import s from "@/components/landing-v2/v2.module.css"

import x from "./l1.module.css"
import { AishaLine, AishaNote } from "./aisha"
import { Motion } from "./motion"
import { PillarExplorer } from "./pillars"

function Icon({ icon, size = 20 }: { icon: IconSvgElement; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={2} aria-hidden="true" />
}

const navItems: NavLink[] = [
  { label: "What it is", href: "#what" },
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "What's live", href: "#status" },
  { label: "Pricing", href: "#pricing" },
]

/* Hero: the layout of the hero on `/` (HeroEditorial in components/landing/sections/hero),
   drawn in this page's bold style. Same copy, search and five-step strip. */

const heroSteps: { title: string; body: string; color: Color }[] = [
  { title: "Choose a role", body: "Pick the job you want to land.", color: "yellow" },
  { title: "See the gap", body: "The skills it needs that you don't have yet.", color: "lime" },
  { title: "Follow the plan", body: "An ordered roadmap with the right resources.", color: "sky" },
  { title: "Prove your skills", body: "Practice, projects and tests that count.", color: "pink" },
  { title: "Get ready", body: "Resume, portfolio and interview prep.", color: "violet" },
]

const tryRoles = [
  { label: "Frontend developer", href: "/signup?role=Frontend+developer" },
  { label: "Data analyst", href: "/signup?role=Data+analyst" },
  { label: "UI/UX designer", href: "/signup?role=UI%2FUX+designer" },
]

function Hero() {
  return (
    <section className={x.hero}>
      <div className={s.wrap}>
        <div className={x.heroTop}>
          <p className={x.announce}>
            <b>New</b>
            Career roadmaps are coming to Skillie
          </p>
          <span className={x.heroNote}>Free to start · Your progress stays yours</span>
        </div>

        <h1 className={x.heroTitle}>
          <span>Learn the right skills.</span>
          <span>
            <mark>Prove you&apos;re ready.</mark>
          </span>
        </h1>

        <div className={x.heroRow}>
          <p className={x.heroLead}>
            Pick the job you want. Skillie shows the skills you&apos;re missing, gives you a roadmap with
            the right resources in the right order, and helps you turn what you learn into evidence
            employers can see.
          </p>
          <div className={x.heroSearchCol}>
            <form action="/signup" method="get" role="search" className={x.heroSearch}>
              <Icon icon={Search01Icon} size={20} />
              <label htmlFor="hero-role" className={s.srOnly}>
                Which job do you want?
              </label>
              <input id="hero-role" name="role" type="text" placeholder="Which job do you want?" autoComplete="off" />
              <button type="submit" className={s.btn}>
                Find my roadmap
              </button>
            </form>
            <p className={x.heroTry}>
              <span>Try:</span>
              {tryRoles.map((role) => (
                <Link key={role.label} href={role.href}>
                  {role.label}
                </Link>
              ))}
            </p>
          </div>
        </div>

        <ol className={x.heroSteps}>
          {heroSteps.map((step, index) => (
            <li key={step.title}>
              <span className={cn(x.heroStepNum, s[`bg_${step.color}`])}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <b>{step.title}</b>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* What Skillie is, in 30 seconds */

const notThis = [
  { label: "A course website", why: "We point you to the best courses out there, free and paid." },
  { label: "A job board", why: "We get you ready to apply. Job tracking comes later." },
  { label: "Just a resume builder", why: "Your resume is the last step, built from real proof." },
]

const chain: { label: string; icon: IconSvgElement; color: Color }[] = [
  { label: "Your dream job", icon: Target02Icon, color: "yellow" },
  { label: "Skills it needs", icon: Compass01Icon, color: "lime" },
  { label: "Roadmap + resources", icon: Route01Icon, color: "sky" },
  { label: "Practice + tests", icon: SourceCodeIcon, color: "pink" },
  { label: "Resume + portfolio", icon: File01Icon, color: "violet" },
  { label: "Interview ready", icon: Mic01Icon, color: "orange" },
]

function WhatItIs() {
  return (
    <section id="what" className={cn(s.section, s.sectionWhite)}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="yellow">Skillie in 30 seconds</Eyebrow>
            <h2 className={s.h2}>
              One app from <mark className={s.markYellow}>“I want this job”</mark> to “I&apos;m ready for it”.
            </h2>
          </div>
          <p className={s.lead}>
            Right now you&apos;d need YouTube, five course sites, a resume template, a test app and a lot of
            guessing. Skillie connects all of it to one goal: the job you picked.
          </p>
          <AishaNote step="Meet Aisha" className={x.aishaHead}>
            Final-year BCA student in Pune. She wants to be a frontend developer and has 60 hours of
            tutorials with nothing to show for it. Follow her down this page. (A sample story.)
          </AishaNote>
        </div>

        <ol className={cn(x.chain, s.reveal)} aria-label="How Skillie connects everything">
          {chain.map((item, index) => (
            <li key={item.label}>
              <span className={cn(x.chainIcon, s[`bg_${item.color}`])}>
                <Icon icon={item.icon} size={22} />
              </span>
              <b>{item.label}</b>
              {index < chain.length - 1 && (
                <span className={x.chainArrow} aria-hidden="true">
                  <Icon icon={ArrowRight01Icon} size={18} />
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className={x.notGrid}>
          <p className={cn(x.notTitle, s.reveal)}>Skillie is not…</p>
          {notThis.map((item) => (
            <div key={item.label} className={cn(x.notCard, s.reveal)}>
              <span className={x.notX}>
                <Icon icon={Cancel01Icon} size={16} />
              </span>
              <b>{item.label}</b>
              <p>{item.why}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* How it works: five steps, each with what you do, what Skillie does, what you get */

const steps = [
  {
    title: "Pick your target role",
    aisha: "picked Frontend developer",
    you: "Browse careers or search for the role you want.",
    skillie: "Breaks the role into the skills it needs, and the level for each.",
    get: "One clear goal to aim for",
    color: "yellow",
  },
  {
    title: "See your skill gap",
    aisha: "JavaScript weak; React, Git and testing missing",
    you: "Add what you know, or take a quick test.",
    skillie: "Compares you with the role: what you have, what's weak, what's missing.",
    get: "Your gap, in priority order",
    color: "lime",
  },
  {
    title: "Follow your roadmap",
    aisha: "8 hrs a week, Wednesdays off for exams",
    you: "Set your weekly hours and a deadline.",
    skillie: "Builds a step-by-step plan, and replans when life happens.",
    get: "Exactly what to do next",
    color: "sky",
  },
  {
    title: "Prove your skills",
    aisha: "JavaScript Assessed, React Shown in a project",
    you: "Do the exercises, build projects, take the tests.",
    skillie: "Turns each result into evidence on your skills: Assessed or Shown.",
    get: "Receipts for every skill",
    color: "pink",
  },
  {
    title: "Present and prepare",
    aisha: "a resume built from two real projects",
    you: "Build your resume, then practise mock interviews.",
    skillie: "Fills them from your real work. It never invents experience.",
    get: "A profile recruiters can check",
    color: "violet",
  },
] as const

function How() {
  return (
    <section id="how" className={s.section}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="lime">How it works</Eyebrow>
            <h2 className={s.h2}>
              Five steps. <mark className={s.markLime}>Zero guesswork.</mark>
            </h2>
          </div>
          <p className={s.lead}>Here&apos;s exactly what happens after you sign up, and who does what.</p>
          <AishaNote step="Week 1" className={x.aishaHead}>
            She picked Frontend developer, found four skills to work on, and gave Skillie 8 hours a week.
          </AishaNote>
        </div>

        <div className={x.orbit}>
          <div className={x.hub}>
            <span className={x.hubLabel}>Your target role</span>
            <span className={x.hubTitle}>
              Job-<mark>ready</mark>
            </span>
            <span className={x.hubLabel}>Five steps, one loop</span>
          </div>
          {steps.map((step, index) => (
            <article key={step.title} className={cn(x.orbitCard, s.reveal)}>
              <div className={x.orbitTop}>
                <span className={cn(x.orbitNum, s[`bg_${step.color}`])}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
              </div>
              <dl className={x.orbitWho}>
                <div>
                  <dt>You</dt>
                  <dd>{step.you}</dd>
                </div>
                <div>
                  <dt className={x.orbitSkillie}>Skillie</dt>
                  <dd>{step.skillie}</dd>
                </div>
              </dl>
              <p className={x.orbitGet}>
                <small>You get</small>
                {step.get}
              </p>
              <AishaLine>{step.aisha}</AishaLine>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Features: the six pillars */

function Features() {
  return (
    <section id="features" className={cn(s.section, s.sectionWhite)}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="pink">Everything inside</Eyebrow>
            <h2 className={s.h2}>
              Six pillars. <mark className={s.markPink}>One career.</mark>
            </h2>
          </div>
          <p className={s.lead}>
            Every feature lives in one of six pillars. Tap through them to see what each one does, and
            what&apos;s already live.
          </p>
        </div>
        <div className={s.reveal}>
          <PillarExplorer />
        </div>
      </div>
    </section>
  )
}

/* Evidence and readiness */

const readiness = [
  { name: "Technical skills", from: "Skill tests", level: "strong" },
  { name: "Practical projects", from: "Projects reviewed against a rubric", level: "some" },
  { name: "Assessments", from: "Recent mock tests", level: "strong" },
  { name: "Interview practice", from: "Mock interviews and feedback", level: "missing" },
  { name: "Resume", from: "Completeness and relevance", level: "some" },
  { name: "Portfolio", from: "Projects with links and write-ups", level: "missing" },
] as const

const aishaClaims: Claim[] = [
  { name: "JavaScript", note: "Expert", stars: 5 },
  { name: "React", note: "Advanced", stars: 4 },
  { name: "Git", note: "Intermediate", stars: 4 },
  { name: "Team player", note: "Very good", stars: 5 },
]

const aishaReceipts: ReceiptRow[] = [
  { name: "JavaScript", evidence: "assessed", proof: "Passed the JavaScript skill test · 82%" },
  { name: "React", evidence: "project", proof: "Budget tracker app · GitHub + live link" },
  { name: "Git", evidence: "self", proof: "She listed it. A quick test will back it up." },
  { name: "Testing", evidence: "missing", proof: "Frontend roles need it. It's next on her roadmap." },
]

const levelLabel = { strong: "Strong evidence", some: "Some evidence", missing: "Missing evidence" }

function Readiness() {
  return (
    <section id="receipts" className={s.section}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="sky">Evidence over claims</Eyebrow>
            <h2 className={s.h2}>
              Receipts <mark className={s.markSky}>&gt; vibes.</mark>
            </h2>
          </div>
          <p className={s.lead}>
            Anyone can write “React: Expert”. On Skillie, every skill shows how you proved it, and your
            readiness is built only from that proof.
          </p>
          <AishaNote step="Week 14" className={x.aishaHead}>
            JavaScript is Assessed and React is Shown in her budget tracker app. Git is only her word so
            far, and testing is still missing.
          </AishaNote>
        </div>

        <div className={x.readyGrid}>
          <div className={s.reveal}>
            <Receipts title="Aisha's Skill Passport" claims={aishaClaims} receipts={aishaReceipts} />
          </div>

          <div className={cn(x.ready, s.reveal)}>
            <div className={x.readyTop}>
              <div>
                <small className={s.monoLabel}>Readiness · Frontend developer</small>
                <b>Where Aisha stands</b>
              </div>
              <span className={s.sample}>Sample</span>
            </div>
            <ul className={x.readyList}>
              {readiness.map((item) => (
                <li key={item.name}>
                  <div>
                    <b>{item.name}</b>
                    <small>From: {item.from}</small>
                  </div>
                  <span className={cn(x.level, x[`level_${item.level}`])}>
                    <i aria-hidden="true" />
                    {levelLabel[item.level]}
                  </span>
                </li>
              ))}
            </ul>
            <p className={x.readyNote}>
              <Icon icon={Shield01Icon} size={18} />
              This is not a “chance of getting hired”. Skillie will never show one. It&apos;s what you&apos;ve
              proved and what&apos;s missing.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Roadmap */

const roadmapPoints = [
  { title: "Right order", body: "Prerequisites first, so nothing feels impossible." },
  { title: "Fits your week", body: "Effort estimates and a weekly plan around college or work." },
  { title: "Your pick of resources", body: "Free and paid options, labelled by level and length." },
  { title: "Replans with you", body: "Missed a week? Exams? It adjusts, no guilt." },
  { title: "Ends in proof", body: "Every stage closes with a test, exercise or project." },
]

/* Aisha at week 14: three stages done, about 48 hours left */
const aishaStages: Stage[] = [
  { name: "HTML & CSS foundations", state: "done" },
  { name: "JavaScript core", state: "done" },
  { name: "React and components", state: "done" },
  { name: "Git, testing and deploys", state: "now" },
  { name: "Portfolio project", state: "next" },
]

function Roadmap() {
  return (
    <section id="roadmap" className={cn(s.section, s.sectionWhite)}>
      <div className={cn(s.wrap, s.split)}>
        <div className={s.reveal}>
          <Eyebrow color="sky">Roadmaps · coming soon</Eyebrow>
          <h2 className={s.h2}>
            A roadmap, <mark className={s.markSky}>not a checklist.</mark>
          </h2>
          <p className={s.lead}>Drag the slider to see how Aisha&apos;s plan changes with the time she has.</p>
          <ul className={x.points}>
            {roadmapPoints.map((point, index) => (
              <li key={point.title}>
                <span>{index + 1}</span>
                <div>
                  <b>{point.title}</b>
                  <p>{point.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <AishaNote step="Exam month" className={x.roadmapAisha}>
            She fell two weeks behind during exams. Her roadmap moved the dates, not the goal.
          </AishaNote>
        </div>
        <div className={s.reveal}>
          <Planner
            label="Aisha's roadmap · Frontend developer"
            title="Her week"
            stages={aishaStages}
            totalHours={48}
            dayNote="Wednesday is off: she marked it for exam prep."
          />
        </div>
      </div>
    </section>
  )
}

/* Practice and tests */

const practice: { name: string; aisha: string; body: string; items: string[]; icon: IconSvgElement; color: Color }[] = [
  {
    name: "Practice lab",
    aisha: "46 JavaScript exercises, hints on 9",
    body: "Short exercises for every roadmap stage.",
    items: ["Coding challenges with hints", "Real-world tasks, like fixing a bug", "As many tries as you need"],
    icon: SourceCodeIcon,
    color: "lime",
  },
  {
    name: "Projects",
    aisha: "a budget tracker app in React, reviewed and live",
    body: "Briefs written for your target role.",
    items: ["A rubric you see before you start", "Submit a GitHub repo or live link", "Reviewed, then added to your portfolio"],
    icon: Folder01Icon,
    color: "sky",
  },
  {
    name: "Tests and mock tests",
    aisha: "JavaScript skill test, 82%",
    body: "Find out what you really know.",
    items: ["Skill, aptitude and coding tests", "Timed mock tests for placements", "Explanations and results by topic"],
    icon: Quiz01Icon,
    color: "yellow",
  },
  {
    name: "Mock interviews",
    aisha: "first HR round booked for week 18",
    body: "Practise until it feels easy.",
    items: ["Technical, HR and behavioural rounds", "Feedback on clarity and structure", "Coaching, never a hiring decision"],
    icon: Mic01Icon,
    color: "orange",
  },
]

function Practice() {
  return (
    <section id="practice" className={s.section}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="orange">Practice and tests</Eyebrow>
            <h2 className={s.h2}>
              Practice that feels like <mark className={s.markOrange}>the real job.</mark>
            </h2>
          </div>
          <p className={s.lead}>Everything you do here counts as evidence on your skills.</p>
          <AishaNote step="Weeks 3–14" className={x.aishaHead}>
            Everything she practised landed on her Skill Passport as proof.
          </AishaNote>
        </div>
        <ul className={x.practice}>
          {practice.map((item) => (
            <li key={item.name} className={cn(x.practiceCard, s.reveal)}>
              <div className={x.practiceTop}>
                <span className={cn(s.answerIcon, s[`bg_${item.color}`])}>
                  <Icon icon={item.icon} size={22} />
                </span>
                <Soon />
              </div>
              <h3>{item.name}</h3>
              <p>{item.body}</p>
              <ul className={s.ticks}>
                {item.items.map((line) => (
                  <li key={line}>
                    <Icon icon={Tick02Icon} size={16} />
                    {line}
                  </li>
                ))}
              </ul>
              <AishaLine className={x.cardAisha}>{item.aisha}</AishaLine>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* What's live, what's next */

const status: { title: string; tag: string; color: Color; items: { name: string; icon: IconSvgElement }[] }[] = [
  {
    title: "Live now",
    tag: "Use it today",
    color: "lime",
    items: [
      { name: "Account and sign-in", icon: Tick02Icon },
      { name: "Your profile", icon: Tick02Icon },
      { name: "Resume Studio: templates, live preview, PDF", icon: File01Icon },
    ],
  },
  {
    title: "Building now",
    tag: "Next up",
    color: "yellow",
    items: [
      { name: "Career explorer and skill gap", icon: Compass01Icon },
      { name: "Roadmaps and resource library", icon: BookOpen01Icon },
      { name: "Practice lab, projects and tests", icon: CheckmarkBadge01Icon },
      { name: "Skill Passport and portfolio", icon: Shield01Icon },
      { name: "XP, streaks, coins and clans", icon: Target02Icon },
    ],
  },
  {
    title: "Later",
    tag: "On the list",
    color: "sky",
    items: [
      { name: "AI mock interviews", icon: Mic01Icon },
      { name: "Job matching and application tracker", icon: Briefcase01Icon },
      { name: "Skill Battles and seasons", icon: Route01Icon },
    ],
  },
]

function Status() {
  return (
    <section id="status" className={cn(s.section, s.sectionWhite)}>
      <div className={s.wrap}>
        <div className={cn(s.head, s.reveal)}>
          <div>
            <Eyebrow color="lime">Building in public</Eyebrow>
            <h2 className={s.h2}>
              What&apos;s live. <mark className={s.markLime}>What&apos;s next.</mark>
            </h2>
          </div>
          <p className={s.lead}>
            No smoke and mirrors. Here&apos;s exactly what you can use today and what&apos;s on the way. Sign
            up now and new features unlock as they ship.
          </p>
          <AishaNote step="The honest bit" className={x.aishaHead}>
            Aisha is a sample of where Skillie is going. Today you can use your profile and Resume Studio;
            the rest of her story unlocks as it ships.
          </AishaNote>
        </div>
        <div className={x.board}>
          {status.map((column) => (
            <div key={column.title} className={cn(x.column, s.reveal)}>
              <div className={cn(x.columnHead, s[`bg_${column.color}`])}>
                <b>{column.title}</b>
                <small>{column.tag}</small>
              </div>
              <ul>
                {column.items.map((item) => (
                  <li key={item.name}>
                    <Icon icon={item.icon} size={18} />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* FAQ: longer, covers what people actually ask */

const faqs = [
  { q: "So what does Skillie actually do?", a: "You pick a job you want. Skillie shows the skills that job needs, which ones you're missing, where to learn each one and in what order. You prove skills through practice, projects and tests, and Skillie turns that proof into your resume, portfolio and interview prep." },
  { q: "Is it actually free?", a: "Yes. Core learning stays free: your profile, Resume Studio, roadmaps, resources and foundational tests. Premium will add extras like more tests, deeper analytics and more mock interviews." },
  { q: "Will Skillie get me a job?", a: "No one honest can promise that, and we won't. Skillie helps you learn the right things and prove them, which makes you a much stronger candidate." },
  { q: "What can I use right now?", a: "Accounts, your profile and Resume Studio. Roadmaps, tests, practice, the Skill Passport and the game layer are being built, and unlock for you as they ship." },
  { q: "Do you make the courses?", a: "Mostly no. We curate the best courses, docs and practice sites out there and label each one free or paid, with its level, length and language." },
  { q: "I'm not from a tech background. Is this for me?", a: "Yes. Skillie starts from what you already know, including transferable skills from a different field, and only asks you to learn what's new for your target role." },
  { q: "Does it help with campus placements?", a: "That's a big part of it: aptitude and reasoning tests, timed mock tests, coding assessments and interview practice are all on the roadmap." },
  { q: "Can I buy XP, coins or rank?", a: "Nope. Rewards only come from real progress, and Skillie Coins can't be cashed out. Premium adds depth, never shortcuts." },
]

function Faq() {
  return (
    <section id="faq" className={s.section}>
      <div className={cn(s.wrap, s.faq)}>
        <div className={cn(x.faqSide, s.reveal)}>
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

/* Footer: the "Wordmark" version from /refernace/footer (components/landing/sections/footer,
   FooterWordmark) in this page's design system: brand and link columns, a bottom row,
   then "Skillie" set so large the bottom edge cuts it off. */

const footerCols: { title: string; links: { label: string; href?: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Career explorer", href: "#features" },
      { label: "Roadmaps", href: "#roadmap" },
      { label: "Resource library" },
      { label: "Practice and tests", href: "#practice" },
      { label: "Resume Studio", href: "/signup" },
    ],
  },
  {
    title: "Community",
    links: [{ label: "Clans" }, { label: "Skill Battles" }, { label: "Leaderboards" }, { label: "Events" }],
  },
  {
    title: "Company",
    links: [{ label: "About" }, { label: "Contact" }, { label: "Privacy" }, { label: "Terms" }],
  },
]

const footerTopics = ["Skill gaps", "Roadmaps", "Practice", "Tests", "Resume Studio", "Skill Passport", "Mock interviews"]

function Footer() {
  return (
    <footer className={x.footer}>
      <div className={s.wrap}>
        <div className={x.footerGrid}>
          <div className={x.footerBrand}>
            <Link href="/landing-1" className={x.footerLogo} aria-label="Skillie home">
              <LogoWordmark title="Skillie" />
            </Link>
            <p className={x.footerStatement}>Learn the right skills. Prove you&apos;re ready. Take your next step.</p>
            <p className={x.footerTopics}>{footerTopics.join(" / ")}</p>
          </div>
          <div className={x.footerCols}>
            {footerCols.map((col) => (
              <nav key={col.title} aria-label={col.title} className={x.footerCol}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <Link href={link.href}>{link.label}</Link>
                      ) : (
                        <span className={x.footerSoon}>
                          {link.label}
                          <small>Soon</small>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <p className={x.footerWord} aria-hidden="true">
          Skillie
        </p>

        <div className={x.footerBottom}>
          <span>© 2026 Skillie</span>
          <a href="#" className={x.toTop}>
            Back to top <Icon icon={ArrowUp01Icon} size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

/** Landing page, version 1: the loud design with the full story of what Skillie does. */
export function Landing1() {
  return (
    <>
      <Motion />
      <Nav items={navItems} home="/landing-1" />
      <main>
        <Hero />
        <Marquee />
        <WhatItIs />
        <How />
        <Features />
        <Readiness />
        <Roadmap />
        <Practice />
        <Tools
          note={
            <AishaNote step="Week 14">
              She built her resume from her Skill Passport, so every skill on it points to proof.
            </AishaNote>
          }
        />
        <Game
          quest={{ title: "Write 5 unit tests for the budget tracker", meta: "+40 XP · 2 of 5 done" }}
          note={
            <AishaNote step="Week 14" className={x.aishaHead}>
              Her 12-day streak survived exam week, because rest days don&apos;t break it. Her clan, Night
              Owls, is #2 this week.
            </AishaNote>
          }
        />
        <Who
          flag={{ who: "Final-year student", label: "That's Aisha" }}
          note={
            <AishaNote step="Week 0" className={x.aishaHead}>
              Six months before placements, Aisha was the first card. Which one are you?
            </AishaNote>
          }
        />
        <Pricing
          note={
            <AishaNote step="So far" className={x.aishaHead}>
              Aisha has paid ₹0. Everything in her story is on the Free plan.
            </AishaNote>
          }
        />
        <Status />
        <Faq />
        <Cta
          note={
            <AishaNote step="Your turn">Aisha&apos;s first step was picking a role. Yours starts the same way.</AishaNote>
          }
        />
      </main>
      <Footer />
    </>
  )
}
