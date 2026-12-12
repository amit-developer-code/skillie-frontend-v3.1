import { Open_Sans, Raleway } from "next/font/google"

// Fonts used inside the resume sheet. Self-hosted by next/font, so they are
// also available when the sheet is printed to PDF.
export const resumeBody = Open_Sans({
  subsets: ["latin"],
  variable: "--font-resume-body",
})

export const resumeDisplay = Raleway({
  subsets: ["latin"],
  variable: "--font-resume-display",
})
