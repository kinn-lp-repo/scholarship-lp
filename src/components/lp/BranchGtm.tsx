import Script from "next/script";
import { gtmLoaderScript } from "@/lib/gtm";

/**
 * A branch's own Google Tag Manager container (`gtmId` in
 * src/content/schools.ts): the noscript iframe, then the page's children,
 * then the loader after hydration (delayed until the first interaction or
 * 4 s, see gtmLoaderScript in src/lib/gtm.ts). The events pushed to it are the group's
 * PGOS events (src/lib/gtm.ts); the dataLayer queues them until the
 * container arrives.
 */
export function BranchGtm({ gtmId, children }: { gtmId: string; children: React.ReactNode }) {
  return (
    <>
      {/* Google Tag Manager (noscript) */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      {children}
      {/* Google Tag Manager: the branch's container, on first interaction or after 4 s. */}
      <Script id="gtm" strategy="afterInteractive">
        {gtmLoaderScript(gtmId)}
      </Script>
    </>
  );
}
