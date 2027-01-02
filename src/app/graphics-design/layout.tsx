import type { Metadata } from "next";
import { PAGE_URL, SITE_URL } from "@/lib/graphicsDesignData";

const TITLE = "Graphic Design Services in Bangladesh | Pixel & Code";
const DESCRIPTION =
  "Logo design, branding, social media graphics, print materials and packaging design in Bangladesh. Clear plans, quick feedback and print-ready files. Get a free quote.";
const OG_IMAGE = `${SITE_URL}/social%20design%2001.jpeg`;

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
    images: [{ url: OG_IMAGE, alt: "Graphic design by Pixel & Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function GraphicsDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}