import type { Metadata } from "next";
import localFont from "next/font/local";
import { content } from "./scholarship/content";
import "./globals.css";

// Bricolage Grotesque for headings, Instrument Sans for everything else and
// Instrument Serif Italic for accents, all self-hosted through next/font.
// Bricolage is the full variable font (opsz, wdth, wght).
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

const serifItalic = localFont({
  src: "../fonts/instrument-serif-italic-latin.woff2",
  variable: "--font-serif-italic",
  weight: "400",
  style: "italic",
  display: "swap",
});

// Fallback for the 404 page; the title and description come from the branch's scholarship content.
export const metadata: Metadata = content.meta;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${bricolage.variable} ${instrument.variable} ${serifItalic.variable} h-full antialiased`}
      // Browser extensions (QuillBot adds data-qb-installed) inject attributes on <html> before React hydrates; ignore those mismatches on this element only.
      suppressHydrationWarning
    >
      <body className="cbse-body flex min-h-full flex-col">{children}</body>
    </html>
  );
}
