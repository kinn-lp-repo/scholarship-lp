import localFont from "next/font/local";

/**
 * The senior secondary page's one extra font: Instrument Sans Italic for the
 * second line of the hero heading ("starts in Grade 11."), as in the Figma
 * file. The page's other fonts (Bricolage Grotesque, Instrument Sans) come
 * from the root layout. Only this page imports this file, so only it
 * preloads it.
 */
export const instrumentItalic = localFont({
  src: "../../fonts/instrument-sans-italic-latin.woff2",
  variable: "--font-instrument-italic",
  weight: "400 700",
  style: "italic",
  display: "swap",
});
