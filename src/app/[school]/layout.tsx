import Script from "next/script";
import { notFound } from "next/navigation";
import { getSchool, SCHOOL_SLUGS } from "@/content/schools";

/**
 * Every page of a branch (/<school>/<program>) loads that branch's own Google
 * Tag Manager container (`gtmId` in src/content/schools.ts). The events pushed
 * to it are the group's PGOS events (src/lib/gtm.ts); the dataLayer queues them
 * until the container arrives.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return SCHOOL_SLUGS.map((school) => ({ school }));
}

export default async function SchoolLayout({ children, params }: { children: React.ReactNode; params: Promise<{ school: string }> }) {
  const { school: slug } = await params;
  const school = getSchool(slug);
  if (!school) notFound();
  const { gtmId } = school;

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
