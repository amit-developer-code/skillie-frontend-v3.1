import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon, Moon02Icon, Sword01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import type { Kind } from "./data"
import { Sample } from "./parts"
import s from "./rewards.module.css"

const titles: Record<Kind, string> = {
  xp: "Your level",
  coins: "Wallet",
  quests: "This week",
  clans: "Your clan",
}

/** A small light panel with a sample of one reward. Decorative: every number in it is made up. */
export function RewardScreen({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <div className={cn(s.screen, className)} aria-hidden="true">
      <div className={s.screenBar}>
        <span>{titles[kind]}</span>
        <Sample />
      </div>
      <div className={s.screenBody}>
        {kind === "xp" && <Xp />}
        {kind === "coins" && <Coins />}
        {kind === "quests" && <Quests />}
        {kind === "clans" && <Clans />}
      </div>
    </div>
  )
}

function Xp() {
  return (
    <div className={s.mxp}>
      <div className={s.mxpTop}>
        <b>Level 12</b>
        <span className={s.rankPill}>Builder</span>
      </div>
      <div className={s.bar}>
        <i style={{ width: "62%" }} />
      </div>
      <small className={s.muted}>Next level after two more roadmap tasks</small>
      <ul className={s.feed}>
        <li>
          <span>Passed the JavaScript test</span>
          <b>+XP</b>
        </li>
        <li>
          <span>Finished a roadmap task</span>
          <b>+XP</b>
        </li>
      </ul>
    </div>
  )
}

function Coins() {
  return (
    <div className={s.mcoins}>
      <div className={s.balance}>
        <span className={s.coin} />
        <b>240</b>
        <small>coins earned</small>
      </div>
      <p className={s.miniLabel}>Spend on</p>
      <ul className={s.spend}>
        <li>Advanced mock test</li>
        <li>Practice pack</li>
        <li>Profile theme</li>
      </ul>
      <p className={s.cant}>
        <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.4} />
        Can&apos;t buy XP, rank or scores
      </p>
    </div>
  )
}

const week = [
  { day: "M", state: "done" },
  { day: "T", state: "done" },
  { day: "W", state: "rest" },
  { day: "T", state: "done" },
  { day: "F", state: "done" },
  { day: "S", state: "todo" },
  { day: "S", state: "todo" },
] as const

function Quests() {
  return (
    <div className={s.mquests}>
      <p className={s.miniLabel}>Weekly quest · 2 of 3</p>
      <ul className={s.quest}>
        {[
          { task: "Finish 3 roadmap tasks", done: true },
          { task: "Pass one practice set", done: true },
          { task: "Start your first project", done: false },
        ].map((item) => (
          <li key={item.task} className={cn(item.done && s.questDone)}>
            <span>{item.done && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.6} />}</span>
            {item.task}
          </li>
        ))}
      </ul>
      <p className={s.miniLabel}>Learning days</p>
      <ol className={s.week}>
        {week.map((item, index) => (
          <li key={index} className={s[`day_${item.state}`]}>
            <span>
              {item.state === "done" && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.6} />}
              {item.state === "rest" && <HugeiconsIcon icon={Moon02Icon} size={11} strokeWidth={2.2} />}
            </span>
            {item.day}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Clans() {
  return (
    <div className={s.mclans}>
      <div className={s.clanTop}>
        <span className={s.clanBadge}>FF</span>
        <div>
          <b>Frontend Friends</b>
          <small className={s.muted}>8 members · React focus</small>
        </div>
      </div>
      <p className={s.miniLabel}>Shared goal this week</p>
      <div className={s.bar}>
        <i style={{ width: "74%" }} />
      </div>
      <div className={s.battle}>
        <HugeiconsIcon icon={Sword01Icon} size={16} strokeWidth={2} />
        <div>
          <b>Skill Battle · JavaScript</b>
          <small className={s.muted}>10 questions · scored on accuracy</small>
        </div>
      </div>
    </div>
  )
}
