import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  ArrowUp01Icon,
  Award01Icon,
  Building03Icon,
  Castle01Icon,
  Css3Icon,
  Home01Icon,
  PaintBoardIcon,
  ReactIcon,
  Shield01Icon,
  ShoppingBag01Icon,
  Sword01Icon,
  Timer01Icon,
  Book02Icon,
  Cancel01Icon,
  ChampionIcon,
  Coins01Icon,
  FireIcon,
  Flag01Icon,
  LockIcon,
  Medal01Icon,
  Moon02Icon,
  Quiz01Icon,
  RepeatIcon,
  SourceCodeIcon,
  StarIcon,
  Tick02Icon,
  UserGroupIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { RewardsArcadeTabs } from "./arcade"
import { ranks, rewards } from "./data"
import { RewardScreen } from "./mocks"
import { FairLine, Head, Sample } from "./parts"
import s from "./rewards.module.css"

/** Every version takes an optional anchor as `id` (this section has none in the layout doc). */
type Props = { id?: string }

function Band({ id, children }: Props & { children: React.ReactNode }) {
  return (
    <section id={id} className={s.section}>
      <div className={s.container}>
        <Head />
        {children}
      </div>
    </section>
  )
}

/* V1 · Cards: the original. Four glassy cards on the dark band and the no-pay-to-win line */

export function RewardsCards({ id }: Props) {
  return (
    <Band id={id}>
      <ul className={s.cards}>
        {rewards.map((reward) => (
          <li key={reward.kind} className={s.card}>
            <span className={s.icon}>
              <HugeiconsIcon icon={reward.icon} size={22} strokeWidth={1.8} />
            </span>
            <h3>{reward.name}</h3>
            <p>{reward.body}</p>
          </li>
        ))}
      </ul>
      <FairLine />
    </Band>
  )
}

/* V2 · Ladder: the six ranks as rising steps beside the four rewards */

export function RewardsLadder({ id }: Props) {
  const here = 2
  return (
    <Band id={id}>
      <div className={s.ladderWrap}>
        <div className={s.ladderCard}>
          <div className={s.ladderTop}>
            <p className={s.miniLabelDark}>Ranks, from your first lesson up</p>
            <Sample />
          </div>
          <ol className={s.ladder}>
            {ranks.map((rank, index) => (
              <li key={rank} className={cn(index <= here && s.stepDone, index === here && s.stepHere)}>
                {index === here && <span className={s.youTag}>You</span>}
                <span className={s.step} style={{ height: `${36 + index * 26}px` }} />
                <b>{rank}</b>
              </li>
            ))}
          </ol>
          <p className={s.ladderNote}>Ranks show progress in Skillie. They aren&apos;t a job title.</p>
        </div>
        <ul className={s.ladderList}>
          {rewards.map((reward) => (
            <li key={reward.kind}>
              <span className={s.icon}>
                <HugeiconsIcon icon={reward.icon} size={20} strokeWidth={1.8} />
              </span>
              <div>
                <h3>{reward.name}</h3>
                <p>{reward.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <FairLine />
    </Band>
  )
}

/* V3 · Fair play: what earns rewards and what never does, side by side, then the four rewards */

const counts = [
  "Passing a skill test",
  "Finishing a project",
  "Completing roadmap tasks",
  "Hitting a weekly quest",
  "Learning days in a streak",
]

const never = [
  "Paying money",
  "Clicks and time in the app",
  "Retrying the same test to farm points",
  "Being in a bigger clan",
  "Opening the app without learning",
]

export function RewardsFair({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.fairGrid}>
        <div className={cn(s.fairCol, s.fairYes)}>
          <h3>What earns rewards</h3>
          <ul>
            {counts.map((item) => (
              <li key={item}>
                <span>
                  <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.6} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(s.fairCol, s.fairNo)}>
          <h3>What never does</h3>
          <ul>
            {never.map((item) => (
              <li key={item}>
                <span>
                  <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={2.6} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul className={s.chips}>
        {rewards.map((reward) => (
          <li key={reward.kind}>
            <span className={s.iconSmall}>
              <HugeiconsIcon icon={reward.icon} size={16} strokeWidth={1.8} />
            </span>
            <div>
              <b>{reward.name}</b>
              <small>{reward.guard}</small>
            </div>
          </li>
        ))}
      </ul>
    </Band>
  )
}

/* V4 · Board: four tiles, each with a sample of that reward (level, wallet, week, clan) */

export function RewardsBoard({ id }: Props) {
  return (
    <Band id={id}>
      <ul className={s.board}>
        {rewards.map((reward) => (
          <li key={reward.kind} className={cn(s.boardTile, s[`board_${reward.kind}`])}>
            <div className={s.boardHead}>
              <span className={s.icon}>
                <HugeiconsIcon icon={reward.icon} size={20} strokeWidth={1.8} />
              </span>
              <div>
                <h3>{reward.name}</h3>
                <p>{reward.body}</p>
              </div>
            </div>
            <RewardScreen kind={reward.kind} />
          </li>
        ))}
      </ul>
      <FairLine />
    </Band>
  )
}

/* V5 · Arcade: interactive. Four tabs, each with how it works, what it can't do, and a sample */

export function RewardsArcade({ id }: Props) {
  return (
    <Band id={id}>
      <RewardsArcadeTabs />
      <FairLine />
    </Band>
  )
}

/* V6 · Cycle: the eyebrow as a loop. Learn, Practice, Compete, Improve, Repeat, each with the reward it feeds */

const cycle = [
  { step: "Learn", note: "Lessons and roadmap tasks", reward: "XP and levels", icon: Book02Icon },
  { step: "Practice", note: "Exercises and projects", reward: "Skillie Coins", icon: SourceCodeIcon },
  { step: "Compete", note: "Skill Battles with your clan", reward: "Clans and Skill Battles", icon: UserGroupIcon },
  { step: "Improve", note: "Retake a test when you're ready", reward: "A higher level, earned", icon: ArrowUp01Icon },
  { step: "Repeat", note: "Daily and weekly goals", reward: "Quests and streaks", icon: RepeatIcon },
] as const

export function RewardsCycle({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.cycleWrap}>
        <ol className={s.cycle}>
          {cycle.map((item, index) => (
            <li key={item.step} className={s.cycleStep}>
              <span className={s.cycleNum}>0{index + 1}</span>
              <span className={s.icon}>
                <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.8} />
              </span>
              <b>{item.step}</b>
              <small>{item.note}</small>
              <span className={s.cycleReward}>{item.reward}</span>
              {index < cycle.length - 1 && (
                <span className={s.cycleArrow} aria-hidden="true">
                  <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} />
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className={s.cycleBack} aria-hidden="true">
          <HugeiconsIcon icon={RepeatIcon} size={14} strokeWidth={2} />
          Back to Learn, one level up
        </p>
      </div>
      <FairLine />
    </Band>
  )
}

/* V7 · Season track: a sample season with tiers you unlock by learning. Every tier is earned, none is for sale */

const tiers = [
  { tier: 1, prize: "Season badge", need: "Finish 5 roadmap tasks", state: "done", icon: Medal01Icon },
  { tier: 2, prize: "Profile frame", need: "Pass a skill test", state: "done", icon: StarIcon },
  { tier: 3, prize: "Bonus coins", need: "Hit two weekly quests", state: "now", icon: Coins01Icon },
  { tier: 4, prize: "Practice pack", need: "Ship a project", state: "locked", icon: SourceCodeIcon },
  { tier: 5, prize: "Season title", need: "Finish a roadmap stage", state: "locked", icon: ChampionIcon },
] as const

export function RewardsSeason({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.season}>
        <div className={s.seasonTop}>
          <div>
            <p className={s.miniLabelDark}>Season track</p>
            <h3>Spring season</h3>
          </div>
          <Sample />
        </div>
        <ol className={s.track}>
          {tiers.map((item) => (
            <li key={item.tier} className={s[`tier_${item.state}`]}>
              <span className={s.tierDot} aria-hidden="true">
                {item.state === "done" ? (
                  <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.6} />
                ) : item.state === "locked" ? (
                  <HugeiconsIcon icon={LockIcon} size={13} strokeWidth={2} />
                ) : (
                  item.tier
                )}
              </span>
              <div className={s.tierCard}>
                <span className={s.iconSmall}>
                  <HugeiconsIcon icon={item.icon} size={16} strokeWidth={1.8} />
                </span>
                <b>{item.prize}</b>
                <small>{item.need}</small>
                <em className={s.tierState}>
                  {item.state === "done" ? "Unlocked" : item.state === "now" ? "In progress" : "Locked"}
                </em>
              </div>
            </li>
          ))}
        </ol>
        <p className={s.seasonNote}>
          <HugeiconsIcon icon={Flag01Icon} size={14} strokeWidth={2} />
          Every tier is earned by learning. There is no paid shortcut to a higher tier.
        </p>
      </div>
    </Band>
  )
}

/* V8 · Leaderboard: a sample weekly board beside the rules that keep it fair */

const board = [
  { name: "Riya", clan: "Frontend Friends", you: false },
  { name: "Daniel", clan: "SQL Squad", you: false },
  { name: "You", clan: "Frontend Friends", you: true },
  { name: "Mei", clan: "Data Crew", you: false },
  { name: "Private learner", clan: "Hidden", you: false, hidden: true },
] as const

const boardRules = [
  { text: "Opt-in. You choose whether to appear at all.", icon: Tick02Icon },
  { text: "Private profiles show up as hidden.", icon: ViewOffIcon },
  { text: "Scores reset each season, so new learners can catch up.", icon: RepeatIcon },
  { text: "Nobody is ranked by what they paid.", icon: Cancel01Icon },
]

export function RewardsLeaderboard({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.lbWrap}>
        <div className={s.lb} aria-hidden="true">
          <div className={s.lbTop}>
            <div className={s.lbTabs}>
              <span className={s.lbTabOn}>This week</span>
              <span>Friends</span>
              <span>Clan</span>
            </div>
            <Sample />
          </div>
          <ol className={s.lbList}>
            {board.map((row, index) => (
              <li key={row.name} className={cn(row.you && s.lbYou, "hidden" in row && s.lbHidden)}>
                <span className={s.lbRank}>{index + 1}</span>
                <span className={s.lbAvatar}>{"hidden" in row ? "?" : row.name[0]}</span>
                <div>
                  <b>{row.name}</b>
                  <small>{row.clan}</small>
                </div>
                <span className={s.lbBar}>
                  <i style={{ width: `${92 - index * 14}%` }} />
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className={s.lbSide}>
          <h3>Compete if you want to. Never because you have to.</h3>
          <ul className={s.lbRules}>
            {boardRules.map((rule) => (
              <li key={rule.text}>
                <span>
                  <HugeiconsIcon icon={rule.icon} size={14} strokeWidth={2.2} />
                </span>
                {rule.text}
              </li>
            ))}
          </ul>
          <ul className={s.miniRewards}>
            {rewards.map((reward) => (
              <li key={reward.kind}>
                <HugeiconsIcon icon={reward.icon} size={15} strokeWidth={1.8} />
                {reward.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  )
}

/* V9 · A week: one sample learner's week, day by day, and what each day earned. Includes a rest day */

const days = [
  { day: "Mon", did: "Two roadmap tasks", earned: ["XP"], icon: Book02Icon },
  { day: "Tue", did: "Passed the JavaScript test", earned: ["XP", "Coins"], icon: Quiz01Icon },
  { day: "Wed", did: "Rest day", earned: ["Streak kept"], icon: Moon02Icon, rest: true },
  { day: "Thu", did: "Practice set with the clan", earned: ["XP", "Clan goal"], icon: UserGroupIcon },
  { day: "Fri", did: "Weekly quest done", earned: ["Coins", "Badge"], icon: Award01Icon },
] as const

export function RewardsWeek({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.weekCard}>
        <div className={s.weekTop}>
          <p className={s.miniLabelDark}>One learner&apos;s week</p>
          <Sample />
        </div>
        <ol className={s.days}>
          {days.map((item) => (
            <li key={item.day} className={cn("rest" in item && s.dayRest)}>
              <span className={s.dayName}>{item.day}</span>
              <span className={s.icon}>
                <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.8} />
              </span>
              <b>{item.did}</b>
              <span className={s.earned}>
                {item.earned.map((tag) => (
                  <em key={tag}>
                    <HugeiconsIcon icon={tag === "Streak kept" ? FireIcon : Tick02Icon} size={11} strokeWidth={2.4} />
                    {tag}
                  </em>
                ))}
              </span>
            </li>
          ))}
        </ol>
        <p className={s.weekNote}>A rest day doesn&apos;t break your streak. Streaks count learning days, not app opens.</p>
      </div>
      <FairLine />
    </Band>
  )
}

/* V10 · Badge shelf: badges you earn for real milestones, each showing exactly what it takes */

const badges = [
  { name: "First test", need: "Pass any skill test", earned: true, icon: Quiz01Icon },
  { name: "Builder", need: "Ship your first project", earned: true, icon: SourceCodeIcon },
  { name: "Steady", need: "Learn on 20 days", earned: true, icon: FireIcon },
  { name: "Team player", need: "Help your clan hit a weekly goal", earned: false, icon: UserGroupIcon },
  { name: "Roadmap done", need: "Finish a full roadmap", earned: false, icon: Flag01Icon },
  { name: "Comeback", need: "Retake a test and improve", earned: false, icon: ArrowUp01Icon },
] as const

export function RewardsShelf({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.shelfWrap}>
        <div className={s.shelf}>
          <div className={s.weekTop}>
            <p className={s.miniLabelDark}>Badges · 3 of 6</p>
            <Sample />
          </div>
          <ul className={s.badges}>
            {badges.map((badge) => (
              <li key={badge.name} className={cn(!badge.earned && s.badgeLocked)}>
                <span className={s.medal} aria-hidden="true">
                  <HugeiconsIcon icon={badge.earned ? badge.icon : LockIcon} size={22} strokeWidth={1.8} />
                </span>
                <b>{badge.name}</b>
                <small>{badge.need}</small>
                <em>{badge.earned ? "Earned" : "Not yet"}</em>
              </li>
            ))}
          </ul>
          <p className={s.weekNote}>Every badge shows what it takes. None can be bought.</p>
        </div>
        <ul className={s.ladderList}>
          {rewards.map((reward) => (
            <li key={reward.kind}>
              <span className={s.icon}>
                <HugeiconsIcon icon={reward.icon} size={20} strokeWidth={1.8} />
              </span>
              <div>
                <h3>{reward.name}</h3>
                <p>{reward.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <FairLine />
    </Band>
  )
}

/* V11 · Pledge: the no-pay-to-win promise is the hero, in large type; the four rewards sit under it */

const pledges = [
  { text: "You can't buy XP.", icon: ChampionIcon },
  { text: "You can't buy a higher rank.", icon: ArrowUp01Icon },
  { text: "You can't buy a better score.", icon: Quiz01Icon },
] as const

export function RewardsPledge({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.pledge}>
        <span className={s.pledgeShield} aria-hidden="true">
          <HugeiconsIcon icon={Shield01Icon} size={30} strokeWidth={1.6} />
        </span>
        <p className={s.miniLabelDark}>Our promise</p>
        <ul className={s.pledgeList}>
          {pledges.map((item) => (
            <li key={item.text}>{item.text}</li>
          ))}
        </ul>
        <p className={s.pledgeSub}>Every point, coin and badge comes from something you learned or built.</p>
      </div>
      <ul className={s.cards}>
        {rewards.map((reward) => (
          <li key={reward.kind} className={s.card}>
            <span className={s.icon}>
              <HugeiconsIcon icon={reward.icon} size={22} strokeWidth={1.8} />
            </span>
            <h3>{reward.name}</h3>
            <p>{reward.guard}</p>
          </li>
        ))}
      </ul>
    </Band>
  )
}

/* V12 · Skill tree: a sample tree for a frontend roadmap. Nodes unlock as you prove each skill */

const nodes = [
  { id: "html", label: "HTML and CSS", x: 50, y: 12, state: "done", icon: Css3Icon },
  { id: "js", label: "JavaScript", x: 26, y: 46, state: "done", icon: SourceCodeIcon },
  { id: "a11y", label: "Accessibility", x: 74, y: 46, state: "done", icon: UserGroupIcon },
  { id: "react", label: "React", x: 14, y: 84, state: "now", icon: ReactIcon },
  { id: "test", label: "Testing", x: 50, y: 84, state: "locked", icon: Quiz01Icon },
  { id: "design", label: "UI design", x: 86, y: 84, state: "locked", icon: PaintBoardIcon },
] as const

const edges = [
  ["html", "js"],
  ["html", "a11y"],
  ["js", "react"],
  ["js", "test"],
  ["a11y", "design"],
] as const

export function RewardsTree({ id }: Props) {
  const at = (key: string) => nodes.find((node) => node.id === key)!
  return (
    <Band id={id}>
      <div className={s.treeWrap}>
        <div className={s.treeCard}>
          <div className={s.weekTop}>
            <p className={s.miniLabelDark}>Skill tree · Frontend developer</p>
            <Sample />
          </div>
          <div className={s.tree} aria-hidden="true">
            <svg className={s.treeLines} viewBox="0 0 100 100" preserveAspectRatio="none">
              {edges.map(([from, to]) => {
                const a = at(from)
                const b = at(to)
                const open = a.state === "done" && b.state !== "locked"
                return (
                  <line
                    key={from + to}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className={open ? s.lineOpen : s.lineLocked}
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
            </svg>
            {nodes.map((node) => (
              <span
                key={node.id}
                className={cn(s.node, s[`node_${node.state}`])}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <span className={s.nodeIcon}>
                  <HugeiconsIcon icon={node.state === "locked" ? LockIcon : node.icon} size={18} strokeWidth={1.8} />
                </span>
                <b>{node.label}</b>
              </span>
            ))}
          </div>
          <ul className={s.treeLegend}>
            <li>
              <i className={s.legDone} /> Proved
            </li>
            <li>
              <i className={s.legNow} /> In progress
            </li>
            <li>
              <i className={s.legLocked} /> Locked
            </li>
          </ul>
        </div>
        <div className={s.lbSide}>
          <h3>Watch your skills grow, one proven step at a time.</h3>
          <p className={s.sideText}>
            A node unlocks when you pass its test or show it in a project, not when you click through a
            lesson.
          </p>
          <ul className={s.miniRewards}>
            {rewards.map((reward) => (
              <li key={reward.kind}>
                <HugeiconsIcon icon={reward.icon} size={15} strokeWidth={1.8} />
                {reward.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FairLine />
    </Band>
  )
}

/* V13 · Kingdom: a sample "learning kingdom" where each skill you prove adds a building. Empty plots show what's next */

const plots = [
  { skill: "HTML and CSS", built: true, icon: Home01Icon },
  { skill: "JavaScript", built: true, icon: Castle01Icon },
  { skill: "Git", built: true, icon: Building03Icon },
  { skill: "Accessibility", built: true, icon: Home01Icon },
  { skill: "React", built: false },
  { skill: "Testing", built: false },
  { skill: "TypeScript", built: false },
  { skill: "UI design", built: false },
] as const

export function RewardsKingdom({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.kingdomWrap}>
        <div className={s.kingdom}>
          <div className={s.weekTop}>
            <p className={s.miniLabelDark}>Your learning kingdom · 4 of 8 built</p>
            <Sample />
          </div>
          <ul className={s.plots} aria-hidden="true">
            {plots.map((plot) => (
              <li key={plot.skill} className={cn(s.plot, plot.built ? s.plotBuilt : s.plotEmpty)}>
                <span className={s.plotArt}>
                  {plot.built ? (
                    <HugeiconsIcon icon={plot.icon} size={30} strokeWidth={1.6} />
                  ) : (
                    <HugeiconsIcon icon={LockIcon} size={18} strokeWidth={1.8} />
                  )}
                </span>
                <b>{plot.skill}</b>
                <small>{plot.built ? "Built" : "Prove it to build"}</small>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.lbSide}>
          <h3>A place that grows only when you do.</h3>
          <p className={s.sideText}>
            Every skill you prove adds a building. Nothing here can be bought, and nothing falls down if you
            take a week off.
          </p>
          <ul className={s.lbRules}>
            {rewards.map((reward) => (
              <li key={reward.kind}>
                <span>
                  <HugeiconsIcon icon={reward.icon} size={14} strokeWidth={2} />
                </span>
                {reward.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FairLine />
    </Band>
  )
}

/* V14 · Battle: one sample Skill Battle, head to head, with the rules that make it fair */

const battleRules = [
  { text: "Same questions for both players", icon: Quiz01Icon },
  { text: "Scored on correct answers", icon: Tick02Icon },
  { text: "Time only breaks a tie", icon: Timer01Icon },
  { text: "No boosts for sale", icon: Cancel01Icon },
]

export function RewardsBattle({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.battleCard}>
        <div className={s.weekTop}>
          <p className={s.miniLabelDark}>
            <HugeiconsIcon icon={Sword01Icon} size={12} strokeWidth={2} /> Skill Battle · JavaScript · 10 questions
          </p>
          <Sample />
        </div>
        <div className={s.versus} aria-hidden="true">
          <div className={s.fighter}>
            <span className={cn(s.lbAvatar, s.fighterYou)}>Y</span>
            <b>You</b>
            <small>Frontend Friends</small>
            <span className={s.score}>8 / 10</span>
            <span className={s.bar}>
              <i style={{ width: "80%" }} />
            </span>
          </div>
          <span className={s.vs}>VS</span>
          <div className={s.fighter}>
            <span className={s.lbAvatar}>R</span>
            <b>Riya</b>
            <small>SQL Squad</small>
            <span className={s.score}>7 / 10</span>
            <span className={s.bar}>
              <i style={{ width: "70%" }} />
            </span>
          </div>
        </div>
        <p className={s.battleResult}>
          <HugeiconsIcon icon={Award01Icon} size={16} strokeWidth={2} />
          You win the round. Both of you see every answer explained.
        </p>
        <ul className={s.battleRules}>
          {battleRules.map((rule) => (
            <li key={rule.text}>
              <span>
                <HugeiconsIcon icon={rule.icon} size={14} strokeWidth={2.2} />
              </span>
              {rule.text}
            </li>
          ))}
        </ul>
      </div>
      <ul className={s.chips}>
        {rewards.map((reward) => (
          <li key={reward.kind}>
            <span className={s.iconSmall}>
              <HugeiconsIcon icon={reward.icon} size={16} strokeWidth={1.8} />
            </span>
            <div>
              <b>{reward.name}</b>
              <small>{reward.body}</small>
            </div>
          </li>
        ))}
      </ul>
    </Band>
  )
}

/* V15 · Trade: a sample of the coin shop, with a clear "Not for sale" shelf beside it */

const shop = [
  { item: "Advanced mock test", price: 120, icon: Quiz01Icon },
  { item: "SQL practice pack", price: 80, icon: SourceCodeIcon },
  { item: "Interview simulation", price: 150, icon: UserGroupIcon },
  { item: "Profile theme", price: 40, icon: PaintBoardIcon },
] as const

const notForSale = ["XP", "Levels and rank", "Test scores", "Leaderboard places"]

export function RewardsTrade({ id }: Props) {
  return (
    <Band id={id}>
      <div className={s.tradeWrap}>
        <div className={s.shop}>
          <div className={s.weekTop}>
            <p className={s.miniLabelDark}>
              <HugeiconsIcon icon={ShoppingBag01Icon} size={12} strokeWidth={2} /> Skillie Trade · spend coins you earned
            </p>
            <Sample />
          </div>
          <ul className={s.shopGrid}>
            {shop.map((item) => (
              <li key={item.item}>
                <span className={s.shopArt}>
                  <HugeiconsIcon icon={item.icon} size={24} strokeWidth={1.7} />
                </span>
                <b>{item.item}</b>
                <span className={s.price}>
                  <span className={s.coin} />
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.nfs}>
          <h3>Not for sale</h3>
          <ul>
            {notForSale.map((item) => (
              <li key={item}>
                <span>
                  <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.6} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p>Core lessons and roadmaps stay free. Coins are earned by learning, and they can&apos;t be cashed out or sent to other people.</p>
        </div>
      </div>
    </Band>
  )
}

export const rewardsVersions = [
  {
    id: "cards",
    name: "Cards",
    description: "The original. Four glassy cards on the dark band, then the dashed “No pay-to-win” line.",
    Component: RewardsCards,
  },
  {
    id: "ladder",
    name: "Ladder",
    description:
      "The six ranks (Explorer to Master) as rising steps with a sample “You” marker, beside the four rewards. Notes that ranks aren't job titles.",
    Component: RewardsLadder,
  },
  {
    id: "fair",
    name: "Fair play",
    description:
      "Leads with fairness: “What earns rewards” beside “What never does”, then the four rewards, each with its guardrail.",
    Component: RewardsFair,
  },
  {
    id: "board",
    name: "Board",
    description:
      "Four tiles in two rows of mixed widths, each with a sample: a level bar, a coin wallet, a week of quests with a rest day, a clan and a Skill Battle.",
    Component: RewardsBoard,
  },
  {
    id: "arcade",
    name: "Arcade",
    description:
      "Interactive. Four tabs; each opens how that reward works, the rule that keeps it fair, and a sample screen.",
    Component: RewardsArcade,
  },
  {
    id: "cycle",
    name: "Cycle",
    description:
      "The eyebrow as a loop: Learn → Practice → Compete → Improve → Repeat, each step tagged with the reward it feeds, and back to Learn one level up.",
    Component: RewardsCycle,
  },
  {
    id: "season",
    name: "Season track",
    description:
      "A sample season with five tiers (badge, frame, coins, practice pack, title), each unlocked by a learning goal. States: unlocked, in progress, locked. No paid shortcut.",
    Component: RewardsSeason,
  },
  {
    id: "leaderboard",
    name: "Leaderboard",
    description:
      "A sample weekly board (with a hidden private learner) beside the fairness rules: opt-in, private profiles, seasonal resets, nobody ranked by money.",
    Component: RewardsLeaderboard,
  },
  {
    id: "week",
    name: "A week",
    description:
      "One sample learner's week, Monday to Friday, and what each day earned (XP, coins, clan goal, badge), including a rest day that keeps the streak.",
    Component: RewardsWeek,
  },
  {
    id: "shelf",
    name: "Badge shelf",
    description:
      "A shelf of six sample badges, three earned and three locked, each showing exactly what it takes. The four rewards sit beside it.",
    Component: RewardsShelf,
  },
  {
    id: "pledge",
    name: "Pledge",
    description:
      "The promise is the hero: “You can't buy XP. You can't buy a higher rank. You can't buy a better score.” in large type, with the four rewards and their fairness rules below.",
    Component: RewardsPledge,
  },
  {
    id: "tree",
    name: "Skill tree",
    description:
      "A sample frontend skill tree: proved, in-progress and locked nodes joined by lines. Nodes unlock when you pass a test or show a skill in a project.",
    Component: RewardsTree,
  },
  {
    id: "kingdom",
    name: "Kingdom",
    description:
      "A sample “learning kingdom”: each proven skill adds a building, empty plots show what's next. Nothing can be bought, and nothing falls down after a week off.",
    Component: RewardsKingdom,
  },
  {
    id: "battle",
    name: "Battle",
    description:
      "One sample Skill Battle, head to head on JavaScript, with the fairness rules (same questions, scored on accuracy, time only breaks ties, no boosts for sale).",
    Component: RewardsBattle,
  },
  {
    id: "trade",
    name: "Trade",
    description:
      "A sample of the coin shop (mock test, practice pack, interview simulation, theme) beside a “Not for sale” list: XP, rank, scores, leaderboard places, core lessons.",
    Component: RewardsTrade,
  },
] as const

export type RewardsVersion = (typeof rewardsVersions)[number]["id"]

/** The landing-page rewards section. Pick a version from `rewardsVersions`. */
export function RewardsSection({ version = "cards" }: { version?: RewardsVersion }) {
  const { Component } = rewardsVersions.find((item) => item.id === version) ?? rewardsVersions[0]
  return <Component id="rewards" />
}
