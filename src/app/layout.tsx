import type { Metadata } from "next";
import localFont from "next/font/local";
import { LpBootstrap } from "@/components/lp/LpBootstrap";
import "./globals.css";

// The Figma file uses Bricolage Grotesque for headings, Instrument Sans for
// everything else and Instrument Serif Italic for one accent, all self-hosted
// through next/font. Bricolage is the full variable font (opsz, wdth, wght):
// Figma sets it with automatic optical size, which draws large headings
// narrower than a single pinned instance would.
const bricolage = localFont({
  src: "../fonts/bricolage-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const instrument = localFont({
  src: "../fonts/instrument-latin.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

// Instrument Serif Italic: the accent in the CBSE hero heading ("not just for exams.").
const serifItalic = localFont({
  src: "../fonts/instrument-serif-italic-latin.woff2",
  variable: "--font-serif-italic",
  weight: "400",
  style: "italic",
  display: "swap",
});

// Site-wide fallback only; each landing page sets its own title, description
// and Open Graph tags in src/app/[school]/[program]/page.tsx from src/content/programs.ts.
export const metadata: Metadata = {
  title: "Pallavi Group of Schools | Admissions 2027–28, Hyderabad",
  description: "Admissions open for 2027–28 at the Pallavi Group of Schools, Hyderabad. Book your child's seat.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${bricolage.variable} ${instrument.variable} ${serifItalic.variable} h-full antialiased`}
      // Browser extensions (QuillBot adds data-qb-installed) inject attributes on <html> before React hydrates; ignore those mismatches on this element only.
      suppressHydrationWarning
    >
      <body className="cbse-body flex min-h-full flex-col">
        {/* Each branch's GTM container is loaded by src/app/[school]/layout.tsx. */}
        {children}
        {/* Once per visit: PGOS events + the location request (src/components/lp/LpBootstrap.tsx). */}
        <LpBootstrap />
      </body>
    </html>
  );
}
