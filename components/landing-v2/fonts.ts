import { Bricolage_Grotesque } from "next/font/google"

/** Chunky grotesk for headings on the redesigned landing page. Sets `--font-loud`. */
export const loud = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-loud",
})
