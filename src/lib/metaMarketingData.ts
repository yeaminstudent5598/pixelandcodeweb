import { packageData } from "./packagesData";

export const SITE_URL = "https://pixelandcode.agency";
export const PAGE_URL = `${SITE_URL}/meta-marketing`;
export const PACKAGES_URL = `${SITE_URL}/packages`;

/* Facebook Ads plan er "starting from" price, packagesData theke auto ashe */
export const META_START_PRICE = packageData.facebook.monthly[0].price;

export type MetaService = {
  key: string;
  title: string;
  description: string;
  features: string[];
  href?: string;
};

export const SERVICES: MetaService[] = [
  {
    key: "lead",
    title: "Lead Generation",
    description:
      "Campaigns that bring you enquiries, calls and messages from people who are ready to talk.",
    features: ["Lead forms and messages", "Clear offer and call to action", "Lead quality checks"],
  },
  {
    key: "sales",
    title: "Sales & Conversions",
    description:
      "Ads built to drive orders and purchases, optimized around the actions that matter to you.",
    features: ["Purchase-focused campaigns", "Conversion tracking", "Budget optimization"],
  },
  {
    key: "awareness",
    title: "Brand Awareness",
    description:
      "Get your brand seen by the right people on Facebook and Instagram.",
    features: ["Reach campaigns", "Consistent brand creatives", "Frequency control"],
  },
  {
    key: "retarget",
    title: "Retargeting & Lookalikes",
    description:
      "Bring back website visitors and find new people who are similar to your best customers.",
    features: ["Custom audiences", "Lookalike audiences", "Warm audience campaigns"],
  },
  {
    key: "tracking",
    title: "Pixel & Conversions API",
    description:
      "We set up Meta Pixel and Conversions API together, so Meta learns from accurate data.",
    features: ["Event setup", "Server-side tracking", "Tracking checks"],
    href: "/web-service",
  },
  {
    key: "creative",
    title: "Creative & Testing",
    description:
      "Strong creatives help Meta find the right people. We design, test and improve your ads.",
    features: ["Ad designs and videos", "Copywriting", "Regular creative tests"],
    href: "/graphics-design",
  },
];

export const FAQS = [
  {
    q: "Do you run ads on both Facebook and Instagram?",
    a: "Yes. We manage your campaigns through Meta Ads Manager, so your ads can run on Facebook, Instagram and other Meta placements.",
  },
  {
    q: "What does the ad credit in your plans mean?",
    a: "Ad credit is the ad spend included in your plan. The amount, the campaign duration and the expected reach range are shown on each plan on our packages page.",
  },
  {
    q: "What are the Meta Pixel and Conversions API?",
    a: "The Meta Pixel tracks what people do on your website, and the Conversions API sends events from your server. Together they give Meta better data, so it can find people who are more likely to buy or enquire.",
  },
  {
    q: "Do I need a website to run Meta ads?",
    a: "Not always. You can run ads that collect leads or messages without a website. But a fast landing page usually brings better results, and we can build one for you.",
  },
  {
    q: "How much reach will I get?",
    a: "Each plan shows an expected reach range. The real numbers depend on your budget, audience, creatives and competition, and we review them with you.",
  },
  {
    q: "How long before I see results?",
    a: "Campaigns usually need a short learning period before they settle. We review results regularly and adjust, instead of changing things too quickly.",
  },
  {
    q: "How much do your Facebook Ads plans cost?",
    a: `Our Facebook Ads plans start from $${META_START_PRICE} per month, with ad credit included. You can compare all plans on our packages page.`,
  },
];