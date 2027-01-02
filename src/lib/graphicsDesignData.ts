import { packageData } from "./packagesData";

export const SITE_URL = "https://pixelandcode.agency";
export const PAGE_URL = `${SITE_URL}/graphics-design`;
export const PACKAGES_URL = `${SITE_URL}/packages`;

const plans = packageData.graphics.monthly;

/* "Starting from" price, packagesData theke auto ashe */
export const GFX_START_PRICE = plans[0].price;

/* 1, 2, 3 revisions: plan er feature text theke auto ber kori, tai page ar plan kokhono ulta bolbe na */
const numberFrom = (features: string[], re: RegExp) => {
  const m = features.join(" ").match(re);
  return m ? Number(m[1]) : null;
};

const joinOr = (items: (string | number)[]) =>
  items.length <= 1
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} or ${items[items.length - 1]}`;

const revisionText = plans
  .map((p) => {
    const n = numberFrom(p.featuresEn, /(\d+)\s+Revisions?/i);
    return n ? `${p.nameEn} includes ${n} ${n === 1 ? "revision" : "revisions"} per design` : null;
  })
  .filter(Boolean)
  .join(", ");

const postCounts = plans
  .map((p) => numberFrom(p.featuresEn, /(\d+)\s+Social Media Posts?/i))
  .filter((n): n is number => n !== null);

export type GraphicsService = {
  key: string;
  title: string;
  description: string;
  features: string[];
  href?: string;
};

export const SERVICES: GraphicsService[] = [
  {
    key: "logo",
    title: "Logo & Brand Identity",
    description:
      "A memorable logo and brand materials that make your business easy to recognise everywhere.",
    features: ["Logo concepts", "Colors and typography", "A consistent brand look"],
  },
  {
    key: "social",
    title: "Social Media Graphics",
    description:
      "Eye-catching designs for Facebook, Instagram and other social media platforms.",
    features: ["Post and story designs", "Offer and campaign graphics", "Consistent look across posts"],
    href: "/digital-marketing",
  },
  {
    key: "print",
    title: "Print Materials",
    description:
      "Business cards, flyers, brochures, posters and all your other print design needs.",
    features: ["Business cards and stationery", "Flyers and brochures", "Print-ready files"],
  },
  {
    key: "packaging",
    title: "Packaging Design",
    description:
      "Attractive, professional packaging that helps your product stand out on the shelf.",
    features: ["Box and label design", "Product packaging", "Print-ready files"],
  },
  {
    key: "ads",
    title: "Ad Creatives",
    description:
      "Designs made for Facebook and Instagram ads, so your offer gets noticed in the feed.",
    features: ["Feed and story formats", "Offer and promo designs", "Variations for testing"],
    href: "/meta-marketing",
  },
];

export const PROCESS = [
  {
    title: "Brief",
    desc: "You tell us about your business, your audience and the look you want.",
  },
  {
    title: "Concepts",
    desc: "We create design concepts that fit your brand and your goals.",
  },
  {
    title: "Feedback",
    desc: "You review the designs and share feedback. We refine them with you.",
  },
  {
    title: "Final files",
    desc: "We deliver your final designs as print-ready and digital files.",
  },
];

export const FAQS = [
  {
    q: "What do you design?",
    a: "We design logos and brand identities, social media graphics, print materials such as business cards, flyers and brochures, packaging, and ad creatives for Facebook and Instagram.",
  },
  {
    q: "Do you design only logos, or a full brand identity?",
    a: "Both. We can design just a logo, or build a full identity with colors, typography and designs for the places your customers see you, so everything looks consistent.",
  },
  {
    q: "How many revisions do I get?",
    a: `${revisionText ? `Revisions depend on your plan: ${revisionText}. ` : ""}For one-off projects we agree on the number of revisions with you before we start, so everyone knows what to expect.`,
  },
  {
    q: "What files will I receive?",
    a: "We deliver your final designs as print-ready and digital files, so you can use them for printing and on social media and websites.",
  },
  {
    q: "How long does a design project take?",
    a: "It depends on what you need. A single social media post is much quicker than a full brand identity. We agree on a timeline with you before we begin, and your feedback speed also affects it.",
  },
  {
    q: "How much does graphic design cost?",
    a: `Our monthly graphic design plans start from $${GFX_START_PRICE}${postCounts.length ? ` and include ${joinOr(postCounts)} social media posts per month, depending on the plan` : ""}. Compare all plans on our packages page, or contact us for a one-off project quote.`,
  },
];