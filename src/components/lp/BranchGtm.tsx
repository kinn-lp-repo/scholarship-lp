import Script from "next/script";

/**
 * A branch's own Google Tag Manager container (`gtmId` in
 * src/content/schools.ts): the noscript iframe, then the page's children,
 * then the loader after hydration. The events pushed to it are the group's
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
      {/* Google Tag Manager: the branch's container, after hydration. */}
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
      </Script>
    </>
  );
}
