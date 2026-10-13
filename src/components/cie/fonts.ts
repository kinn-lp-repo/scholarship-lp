import localFont from "next/font/local";

/*
 * The Cambridge file uses Red Hat Display (headings, buttons, numbers) and
 * Red Hat Text (body). Both are self-hosted. They are not preloaded: the
 * landing-page route is shared by every programme, so a preload here would
 * also download them on the CBSE pages. The fallback metrics next/font
 * generates keep the swap free of layout shift.
 */
export const redHatDisplay = localFont({
  src: "../../fonts/red-hat-display-latin.woff2",
  variable: "--font-red-hat-display",
  weight: "300 900",
  display: "swap",
  preload: false,
});

export const redHatText = localFont({
  src: "../../fonts/red-hat-text-latin.woff2",
  variable: "--font-red-hat-text",
  weight: "300 700",
  display: "swap",
  preload: false,
});
