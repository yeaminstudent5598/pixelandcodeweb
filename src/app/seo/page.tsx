import type { Metadata } from "next";
import { SeoContent } from "../components/shared/SeoContent";
import { PAGE_URL, SITE_URL } from "@/lib/seoData";

const TITLE = "SEO Services in Bangladesh | Pixel & Code";
const DESCRIPTION =
  "SEO services in Bangladesh: keyword research, on-page and technical SEO, content and link building to help customers find you on Google. Get a website audit.";
const OG_IMAGE = `${SITE_URL}/Seo%20team.png`;

export const metadata: Metadata = {
  // absolute: root layout er title template thakleo duibar "| Pixel & Code" hobe na
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Pixel & Code",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: "SEO services by Pixel & Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "SEO", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Search engine optimization",
      serviceType: "SEO",
      description: DESCRIPTION,
      url: PAGE_URL,
      areaServed: { "@type": "Country", name: "Bangladesh" },
      provider: { "@type": "Organization", name: "Pixel & Code", url: SITE_URL },
    },
  ],
};

export default function SeoPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        // "<" escape kora, jate script tag bhenge na jay
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SeoContent />
    </main>
  );
}