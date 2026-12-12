import { Playfair_Display } from "next/font/google"

/** Serif for landing headings. Put `display.variable` on the page root to set `--font-display`. */
export const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
})
