// Creating, importing and repairing resume documents. Every document that
// enters the app (from the database, an imported file or a request body) goes
// through `normalize()`, so the rest of the code can trust its shape.

import type {
  EducationItem,
  ListPath,
  ProjectItem,
  ResumeDocument,
  ResumeProfile,
  SectionKey,
  SkillGroup,
  WorkItem,
} from "./types"

export const SCHEMA_VERSION = 1

export const DEFAULT_TEMPLATE = "timeline"

export const DEFAULT_SECTION_TITLES: Record<SectionKey, string> = {
  summary: "Profile",
  work: "Experience",
  projects: "Projects",
  skills: "Skills",
  education: "Education",
}

// Shape of a valid document, used to coerce untrusted input: unknown keys are
// dropped, missing keys get empty values, and `[x]` means "array of x".
const SHAPE: ResumeDocument = {
  schemaVersion: 0,
  meta: { id: "", title: "", ownerId: "", createdAt: "", updatedAt: "" },
  template: "",
  theme: { accent: "", paper: "" },
  sectionTitles: { summary: "", work: "", projects: "", skills: "", education: "" },
  basics: {
    firstName: "",
    lastName: "",
    label: "",
    image: "",
    email: "",
    phone: "",
    url: "",
    summary: "",
    location: { address: "", city: "", region: "", postalCode: "", country: "" },
    profiles: [{ network: "", username: "", url: "" }],
  },
  work: [
    {
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      summary: "",
      highlights: [""],
    },
  ],
  projects: [
    { name: "", url: "", startDate: "", endDate: "", description: "", highlights: [""], keywords: [""] },
  ],
  education: [{ institution: "", studyType: "", area: "", startDate: "", endDate: "", score: "" }],
  skills: [{ name: "", keywords: [""] }],
}

type Json = Record<string, unknown>

const isObj = (v: unknown): v is Json =>
  v !== null && typeof v === "object" && !Array.isArray(v)

export const clone = <T>(value: T): T => structuredClone(value)

function coerce<T>(shape: T, value: unknown): T {
  if (Array.isArray(shape)) {
    return (Array.isArray(value) ? value.map((v) => coerce(shape[0], v)) : []) as T
  }
  if (isObj(shape)) {
    const out: Json = {}
    for (const key of Object.keys(shape)) {
      out[key] = coerce(shape[key], isObj(value) ? value[key] : undefined)
    }
    return out as T
  }
  if (typeof shape === "boolean") return (value === true || value === "true") as T
  if (typeof shape === "number") {
    return (Number.isFinite(Number(value)) ? Number(value) : shape) as T
  }
  return (value == null || typeof value === "object" ? "" : String(value)) as T
}

/** Empty entries for the editor's "Add" buttons. */
export const blankItem = {
  "basics.profiles": (): ResumeProfile => ({ network: "", username: "", url: "" }),
  work: (): WorkItem => ({ ...clone(SHAPE.work[0]), highlights: [] }),
  projects: (): ProjectItem => ({ ...clone(SHAPE.projects[0]), highlights: [], keywords: [] }),
  education: (): EducationItem => clone(SHAPE.education[0]),
  skills: (): SkillGroup => ({ name: "", keywords: [] }),
} satisfies Record<ListPath, () => unknown>

/** An empty resume with one blank entry in each list except projects, which are optional. */
export function blank(): ResumeDocument {
  const doc = coerce(SHAPE, {})
  doc.schemaVersion = SCHEMA_VERSION
  doc.template = DEFAULT_TEMPLATE
  doc.sectionTitles = { ...DEFAULT_SECTION_TITLES }
  doc.work = [blankItem.work()]
  doc.projects = []
  doc.education = [blankItem.education()]
  doc.skills = [{ name: "Professional", keywords: [] }]
  return doc
}

const SAMPLE: ResumeDocument = {
  schemaVersion: SCHEMA_VERSION,
  meta: { id: "", title: "UX Design Resume", ownerId: "", createdAt: "", updatedAt: "" },
  template: DEFAULT_TEMPLATE,
  theme: { accent: "", paper: "" },
  sectionTitles: { ...DEFAULT_SECTION_TITLES },
  basics: {
    firstName: "Steve",
    lastName: "Warner",
    label: "Lead UX Designer",
    image: "",
    email: "hello@steve.warner.com",
    phone: "+01 234 567 8900",
    url: "",
    summary:
      "Lead UX designer with over ten years of experience crafting intuitive digital products for fintech, " +
      "healthcare and e-commerce brands. I combine user research, interaction design and design-system thinking " +
      "to turn complex problems into simple, delightful experiences, and I enjoy mentoring teams to ship work " +
      "that measurably improves business outcomes.",
    location: { address: "01, Street Park avenue", city: "", region: "NY", postalCode: "", country: "" },
    profiles: [],
  },
  work: [
    {
      company: "Brightline Digital",
      position: "Lead UX Designer",
      location: "",
      startDate: "2021",
      endDate: "",
      current: true,
      summary:
        "Lead a team of six designers across web and mobile banking products, owning research, " +
        "interaction design and the shared design system.\n\n" +
        "Redesigned the onboarding journey, lifting completion by 38% and cutting support tickets " +
        "by a quarter within two release cycles.",
      highlights: [],
    },
    {
      company: "Northwind Studio",
      position: "Senior Product Designer",
      location: "",
      startDate: "2017",
      endDate: "2021",
      current: false,
      summary:
        "Designed end-to-end experiences for healthcare clients, from discovery workshops and " +
        "usability testing to high-fidelity prototypes.\n\n" +
        "Built the studio's first component library, reducing design-to-development hand-off time " +
        "by 40% across concurrent projects.",
      highlights: [],
    },
    {
      company: "Pixel & Co.",
      position: "UX Designer",
      location: "",
      startDate: "2014",
      endDate: "2017",
      current: false,
      summary:
        "Produced wireframes, user flows and visual designs for e-commerce storefronts serving " +
        "more than two million monthly visitors.\n\n" +
        "Ran A/B tests on checkout and product pages that increased conversion rates by 12%.",
      highlights: [],
    },
  ],
  projects: [],
  education: [
    { institution: "Parsons School", studyType: "Master of Design", area: "Interaction Design", startDate: "2012", endDate: "2014", score: "" },
    { institution: "University of Arts", studyType: "Bachelor of Arts", area: "Graphic Design", startDate: "2008", endDate: "2012", score: "" },
    { institution: "Nielsen Norman", studyType: "UX Certification", area: "User Research", startDate: "2016", endDate: "", score: "" },
  ],
  skills: [
    {
      name: "Professional",
      keywords: [
        "Graphic Design", "UI/UX Design", "Web Design", "Content Development",
        "Copywriting", "Corporate Blogging", "Project Management", "Market Research",
      ],
    },
  ],
}

/** A complete example resume. */
export const sample = (): ResumeDocument => clone(SAMPLE)

const isPresent = (s: unknown) => /^\s*(present|current|now)\s*$/i.test(typeof s === "string" ? s : "")
const lines = (s: unknown) =>
  String(s ?? "").split("\n").map((l) => l.trim()).filter(Boolean)
const str = (v: unknown) => (typeof v === "string" ? v : "")
const list = (v: unknown): Json[] => (Array.isArray(v) ? v.filter(isObj) : [])

/** Documents saved by the first version of the standalone builder (flat, template-specific fields). */
function fromLegacy(old: Json): ResumeDocument {
  const doc = blank()
  const b = doc.basics

  b.firstName = str(old.firstName)
  b.lastName = str(old.lastName)
  b.label = str(old.title)
  b.summary = str(old.profile)

  for (const c of list(old.contacts)) {
    const tag = str(c.label).trim().toUpperCase()
    const value = str(c.value).trim()
    if (!value) continue
    if (tag === "E" && !b.email) b.email = value
    else if (tag === "P" && !b.phone) b.phone = value
    else if (tag === "A" && !b.location.address) b.location.address = value
    else if (tag === "W" && !b.url) b.url = value
    else b.profiles.push({ network: str(c.label), username: value, url: "" })
  }

  if (Array.isArray(old.experience)) {
    doc.work = list(old.experience).map((j) => {
      // Blocks made only of "- " lines become highlights; the rest stays as summary.
      const bullet = /^\s*[-•*]\s+/
      const highlights: string[] = []
      const summary = str(j.description)
        .split(/\n\s*\n/)
        .filter((block) => {
          const ls = lines(block)
          if (ls.length && ls.every((l) => bullet.test(l))) {
            highlights.push(...ls.map((l) => l.replace(bullet, "")))
            return false
          }
          return true
        })
        .join("\n\n")
        .trim()
      return {
        company: str(j.company),
        position: str(j.role),
        location: "",
        startDate: str(j.start),
        endDate: isPresent(j.end) ? "" : str(j.end),
        current: isPresent(j.end),
        summary,
        highlights,
      }
    })
  }
  if (Array.isArray(old.education)) {
    doc.education = list(old.education).map((e) => ({
      institution: str(e.school),
      studyType: str(e.degree),
      area: str(e.subject),
      startDate: str(e.start),
      endDate: str(e.end),
      score: "",
    }))
  }
  if (Array.isArray(old.skills)) {
    doc.skills = list(old.skills).map((g) => ({ name: str(g.group), keywords: lines(g.items) }))
  }
  if (isObj(old.settings)) {
    doc.theme = { accent: str(old.settings.accent), paper: str(old.settings.paper) }
  }
  if (isObj(old.headings)) {
    const h = old.headings
    doc.sectionTitles = {
      summary: str(h.profile) || DEFAULT_SECTION_TITLES.summary,
      work: str(h.experience) || DEFAULT_SECTION_TITLES.work,
      projects: DEFAULT_SECTION_TITLES.projects,
      skills: str(h.skills) || DEFAULT_SECTION_TITLES.skills,
      education: str(h.education) || DEFAULT_SECTION_TITLES.education,
    }
  }
  return doc
}

/** Accept the common JSON Resume (jsonresume.org) spellings as aliases. */
function fromJsonResumeAliases(raw: Json): Json {
  const doc = clone(raw)
  const b = doc.basics
  if (isObj(b)) {
    if (!b.firstName && !b.lastName && typeof b.name === "string") {
      const parts = b.name.trim().split(/\s+/)
      b.lastName = parts.length > 1 ? parts.pop() : ""
      b.firstName = parts.join(" ")
    }
    if (isObj(b.location) && !b.location.country && b.location.countryCode) {
      b.location.country = b.location.countryCode
    }
  }
  for (const w of list(doc.work)) {
    if (!w.company && w.name) w.company = w.name
    if (w.current === undefined && w.startDate && !w.endDate) w.current = true
  }
  return doc
}

/**
 * Turn any input (stored, imported, from a request) into a valid,
 * current-version document. Accepts this format, the standalone builder's
 * legacy format and JSON Resume.
 */
export function normalize(raw: unknown): ResumeDocument {
  if (!isObj(raw)) return blank()
  if (!isObj(raw.basics) && ("firstName" in raw || "experience" in raw)) return fromLegacy(raw)

  const doc = coerce(SHAPE, fromJsonResumeAliases(raw))
  doc.schemaVersion = SCHEMA_VERSION
  doc.template = /^[a-z0-9-]{1,40}$/.test(doc.template) ? doc.template : DEFAULT_TEMPLATE
  for (const key of ["accent", "paper"] as const) {
    const color = doc.theme[key].trim().toLowerCase()
    doc.theme[key] = /^#[0-9a-f]{6}$/.test(color) ? color : ""
  }
  // Only https URLs and inline images can be shown (see format.ts safeImageSrc).
  if (!/^(https:\/\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(doc.basics.image.trim())) {
    doc.basics.image = ""
  }
  for (const key of Object.keys(DEFAULT_SECTION_TITLES) as SectionKey[]) {
    if (!doc.sectionTitles[key]) doc.sectionTitles[key] = DEFAULT_SECTION_TITLES[key]
  }
  // Drop blank list entries the editor may have produced.
  for (const w of doc.work) w.highlights = w.highlights.filter((h) => h.trim())
  for (const p of doc.projects) {
    p.highlights = p.highlights.filter((h) => h.trim())
    p.keywords = p.keywords.filter((k) => k.trim())
  }
  for (const s of doc.skills) s.keywords = s.keywords.filter((k) => k.trim())
  return doc
}
