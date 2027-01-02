import type { Metadata } from "next";
import { PAGE_URL, SITE_URL } from "@/lib/metaMarketingData";

const TITLE = "Meta Marketing & Facebook Ads in Bangladesh | Pixel & Code";
const DESCRIPTION =
  "Facebook and Instagram ads in Bangladesh for leads, sales and brand awareness, with pixel tracking, retargeting and clear reports. Get a free consultation.";
const OG_IMAGE = `${SITE_URL}/facebookadscampaign.jpeg`;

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
    images: [{ url: OG_IMAGE, alt: "Meta marketing by Pixel & Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function MetaMarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}