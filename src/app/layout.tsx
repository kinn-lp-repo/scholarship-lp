import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { GTM_ID } from "@/lib/gtm";
import "./globals.css";

// The Figma file uses Bricolage Grotesque for headings and Instrument Sans for
// everything else. Instrument Sans is self-hosted through next/font; Bricolage
// is embedded in src/app/fonts.css (see the note there).
const instrument = localFont({
  src: "../fonts/instrument-latin.woff2",
  variable: "--font-instrument",
  weight: "400 700",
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
    <html lang="en-IN" className={`${instrument.variable} h-full antialiased`}>
      <body className="cbse-body flex min-h-full flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
      </body>
      {/* Google Tag Manager: loaded once for every route, after hydration. Events are pushed from src/lib/gtm.ts. */}
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
    </html>
  );
}
