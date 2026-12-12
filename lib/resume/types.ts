// The resume document. Content is template-neutral: every template renders
// the same document, so switching templates never loses data. The JSON shape
// is defined in ./schema/resume.schema.json; field names follow the JSON
// Resume standard (jsonresume.org) where possible.

export type ResumeMeta = {
  id: string
  title: string
  ownerId: string
  createdAt: string
  updatedAt: string
}

/** "" means "use the template's default". Otherwise "#rrggbb". */
export type ResumeTheme = {
  accent: string
  paper: string
}

export type SectionKey = "summary" | "work" | "projects" | "skills" | "education"

export type ResumeLocation = {
  address: string
  city: string
  region: string
  postalCode: string
  country: string
}

export type ResumeProfile = {
  network: string
  username: string
  url: string
}

export type ResumeBasics = {
  firstName: string
  lastName: string
  label: string
  /** https URL or data: URL. Only templates with a photo show it. */
  image: string
  email: string
  phone: string
  url: string
  /** Plain text. A blank line starts a new paragraph. */
  summary: string
  location: ResumeLocation
  profiles: ResumeProfile[]
}

/** Dates are "YYYY" or "YYYY-MM"; anything else is shown as typed. */
export type WorkItem = {
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  summary: string
  highlights: string[]
}

export type EducationItem = {
  institution: string
  studyType: string
  area: string
  startDate: string
  endDate: string
  score: string
}

/** Dates are "YYYY" or "YYYY-MM"; anything else is shown as typed. */
export type ProjectItem = {
  name: string
  /** Live site or repository. */
  url: string
  startDate: string
  endDate: string
  /** Plain text. A blank line starts a new paragraph. */
  description: string
  highlights: string[]
  /** Technologies used. */
  keywords: string[]
}

export type SkillGroup = {
  name: string
  keywords: string[]
}

export type ResumeDocument = {
  schemaVersion: number
  meta: ResumeMeta
  template: string
  theme: ResumeTheme
  sectionTitles: Record<SectionKey, string>
  basics: ResumeBasics
  work: WorkItem[]
  projects: ProjectItem[]
  education: EducationItem[]
  skills: SkillGroup[]
}

/** The repeating sections, keyed by their path in the document. */
export type ListPath = "basics.profiles" | "work" | "projects" | "education" | "skills"

