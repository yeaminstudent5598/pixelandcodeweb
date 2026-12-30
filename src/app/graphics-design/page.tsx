import { GraphicsDesignContent } from "../components/shared/GraphicsDesignContent";
import { packageData } from "@/lib/packagesData";
import { PACKAGES_URL, PAGE_URL, SITE_URL } from "@/lib/graphicsDesignData";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Graphics Design", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Graphic design",
      serviceType: "Graphic design",
      description:
        "Logo design, branding, social media graphics, print materials and packaging design.",
      url: PAGE_URL,
      areaServed: { "@type": "Country", name: "Bangladesh" },
      provider: { "@type": "Organization", name: "Pixel & Code", url: SITE_URL },
      // price packagesData theke ashe, tai page er sathe ekdom mile thake
      offers: packageData.graphics.monthly.map((p) => ({
        "@type": "Offer",
        name: `Graphic design ${p.nameEn} plan`,
        description: p.featuresEn.join(", "),
        price: p.price,
        priceCurrency: "USD",
        url: PACKAGES_URL,
      })),
    },
  ],
};

export default function GraphicsDesignPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        // "<" escape kora, jate script tag bhenge na jay
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <GraphicsDesignContent />
    </main>
  );
}