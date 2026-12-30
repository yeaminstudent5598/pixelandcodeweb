import { MetaMarketingContent } from "../components/shared/MetaMarketingContent";
import { packageData } from "@/lib/packagesData";
import { PACKAGES_URL, PAGE_URL, SITE_URL } from "@/lib/metaMarketingData";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Meta Marketing", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Meta marketing and Facebook ads",
      serviceType: "Facebook and Instagram advertising",
      description:
        "Facebook and Instagram ad campaigns for leads, sales and brand awareness, with Meta Pixel and Conversions API tracking, retargeting and reporting.",
      url: PAGE_URL,
      areaServed: { "@type": "Country", name: "Bangladesh" },
      provider: { "@type": "Organization", name: "Pixel & Code", url: SITE_URL },
      // price packagesData theke ashe, tai page er sathe ekdom mile thake
      offers: packageData.facebook.monthly.map((p) => ({
        "@type": "Offer",
        name: `Facebook Ads ${p.nameEn} plan`,
        description: p.featuresEn.join(", "),
        price: p.price,
        priceCurrency: "USD",
        url: PACKAGES_URL,
      })),
    },
  ],
};

export default function MetaMarketingPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        // "<" escape kora, jate script tag bhenge na jay
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <MetaMarketingContent />
    </main>
  );
}