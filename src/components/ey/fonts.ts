import localFont from "next/font/local";

/*
 * The Early Years file uses Fredoka (headings, numbers, buttons) and Figtree
 * (text). Both are self-hosted variable fonts. They are not preloaded: the
 * landing-page route is shared by every programme, so a preload here would
 * also download them on the CBSE and Cambridge pages.
 */
export const fredoka = localFont({
  src: "../../fonts/fredoka-latin.woff2",
  variable: "--font-fredoka",
  weight: "300 700",
  display: "swap",
  preload: false,
});

export const figtree = localFont({
  src: "../../fonts/figtree-latin.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
  preload: false,
});
