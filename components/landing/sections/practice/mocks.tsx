import type { ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Idea01Icon, Link01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import type { Kind } from "./data"
import s from "./practice.module.css"

/** Small dark artwork for the top of a card (Cards version). Decorative. */
export function Thumb({ kind }: { kind: Kind }) {
  return (
    <div className={cn(s.thumb, s[`thumb_${kind}`])}>
      <span className={s.thumbBadge}>Coming soon</span>
      <div className={s.thumbArt} aria-hidden="true">
        {kind === "lab" && (
          <pre>
            <i>const</i> total = items{"\n"}
            {"  "}.filter(isPaid){"\n"}
            {"  "}.reduce(sum, 0)
          </pre>
        )}
        {kind === "project" && (
          <div className={s.thumbBars}>
            <span>
              <b style={{ width: "100%" }} />
            </span>
            <span>
              <b style={{ width: "70%" }} />
            </span>
            <span>
              <b style={{ width: "40%" }} />
            </span>
          </div>
        )}
        {kind === "test" && (
          <pre>
            Q4 · Which method returns{"\n"}a new array?{"\n"}
            <i>●</i> map(){"   "}○ forEach()
          </pre>
        )}
        {kind === "interview" && (
          <div className={s.thumbBubbles}>
            <span>Tell me about a project you&apos;re proud of.</span>
            <span>I built a budget tracker that…</span>
          </div>
        )}
      </div>
    </div>
  )
}

const titles: Record<Kind, string> = {
  lab: "Practice set · Array methods",
  project: "Project brief · Product page",
  test: "Mock test · JavaScript core",
  interview: "Mock interview · Frontend",
}

/** A fuller "Sample" screen for each kind of practice (Workspace, Rows, Bento, Loop). */
export function Screen({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <div className={cn(s.screen, className)}>
      <div className={s.screenBar}>
        <span className={s.screenDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={s.screenTitle}>{titles[kind]}</span>
        <span className={s.sampleTag}>Sample</span>
      </div>
      <div className={s.screenBody}>{bodies[kind]}</div>
    </div>
  )
}

const bodies: Record<Kind, ReactNode> = {
  lab: (
    <>
      <pre className={s.code}>
        <span className={s.ln}>1</span>
        <i>const</i> total = items{"\n"}
        <span className={s.ln}>2</span>
        {"  "}.filter(isPaid){"\n"}
        <span className={s.ln}>3</span>
        {"  "}.reduce(sum<mark>, 0</mark>)
      </pre>
      <p className={s.hint}>
        <HugeiconsIcon icon={Idea01Icon} size={15} strokeWidth={2} />
        Hint: give reduce() a starting value.
      </p>
      <p className={s.checks}>
        <span className={s.checkOk}>
          <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.4} />
        </span>
        3 of 3 checks pass
      </p>
    </>
  ),
  project: (
    <>
      <p className={s.brief}>
        <b>Build a responsive product page</b>
        For a frontend developer roadmap, stage 4.
      </p>
      <p className={s.miniLabel}>Rubric</p>
      <ul className={s.rubric}>
        <li>
          Works on phones <span style={{ ["--w" as string]: "100%" }} />
        </li>
        <li>
          Accessible markup <span style={{ ["--w" as string]: "70%" }} />
        </li>
        <li>
          Clean, readable code <span style={{ ["--w" as string]: "40%" }} />
        </li>
      </ul>
      <p className={s.submit}>
        <HugeiconsIcon icon={Link01Icon} size={14} strokeWidth={2} />
        Submit a repo or live link
      </p>
    </>
  ),
  test: (
    <>
      <p className={s.miniLabel}>Question 4 of 10</p>
      <p className={s.question}>Which method returns a new array?</p>
      <ul className={s.options}>
        <li className={s.optionRight}>
          <span className={s.radio} /> map()
          <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.4} />
        </li>
        <li>
          <span className={s.radio} /> forEach()
        </li>
      </ul>
      <p className={s.explain}>map() returns a new array. forEach() returns undefined.</p>
    </>
  ),
  interview: (
    <>
      <div className={s.chat}>
        <span className={s.chatQ}>Tell me about a project you&apos;re proud of.</span>
        <span className={s.chatA}>I built a budget tracker that splits bills between friends…</span>
      </div>
      <p className={s.coach}>
        <b>Coaching</b>
        Name the problem it solved before the tools you used.
      </p>
      <p className={s.coachNote}>Feedback is coaching, not a hiring decision.</p>
    </>
  ),
}
