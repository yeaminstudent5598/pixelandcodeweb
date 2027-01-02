export const SITE_URL = "https://pixelandcode.agency";
export const PAGE_URL = `${SITE_URL}/seo`;

export type SeoService = {
  key: string;
  title: string;
  description: string;
  features: string[];
  href?: string;
};

export const SERVICES: SeoService[] = [
  {
    key: "keywords",
    title: "Keyword Research",
    description:
      "We find the words your customers really search for, and pick the ones that are right for your business.",
    features: ["Customer search terms", "Competitor keyword review", "A focused keyword plan"],
  },
  {
    key: "onpage",
    title: "On-Page SEO",
    description:
      "We improve your page content, titles and meta tags so search engines and people understand your pages.",
    features: ["Titles and descriptions", "Page structure and headings", "Clear, useful content"],
  },
  {
    key: "technical",
    title: "Technical SEO",
    description:
      "We fix speed, mobile-friendliness and indexing problems that hold your website back.",
    features: ["Speed and mobile checks", "Indexing and crawl issues", "Structured data"],
    href: "/web-service",
  },
  {
    key: "offpage",
    title: "Off-Page SEO",
    description:
      "We work on earning links from trusted websites, which builds your site's authority over time.",
    features: ["Quality links only", "Brand mentions", "No spam tactics"],
  },
  {
    key: "content",
    title: "Content SEO",
    description:
      "We guide you on pages and articles that answer your customers' questions and bring the right visitors.",
    features: ["Topic ideas", "Page and article briefs", "Content improvement"],
  },
  {
    key: "reporting",
    title: "Tracking & Reporting",
    description:
      "We track progress with Google Search Console and analytics, and explain it in plain words.",
    features: ["Regular reports", "What we did and why", "Clear next steps"],
  },
];

export const DO_LIST = [
  "Audit your website and explain what we find in plain words",
  "Fix technical issues and improve your page content",
  "Earn links from trusted websites",
  "Track progress and share regular reports",
];

export const DONT_LIST = [
  "Guarantee a #1 ranking, because no one can",
  "Use spam or black-hat tactics that can get your site penalized",
  "Hide what we change on your website",
];

export const PROCESS = [
  {
    title: "Audit",
    desc: "We review your website, competitors and current search visibility to find the biggest opportunities.",
  },
  {
    title: "Plan",
    desc: "We agree on goals and a clear plan, ordered by what will help most.",
  },
  {
    title: "Optimize",
    desc: "We improve your content, fix technical issues and build your authority step by step.",
  },
  {
    title: "Track & improve",
    desc: "We track results, share regular reports and keep improving what works.",
  },
];

export const FAQS = [
  {
    q: "Do you guarantee a #1 ranking on Google?",
    a: "No, and no honest SEO can. Google decides the rankings, and even Google says no one can guarantee a #1 spot. What we do promise is an honest audit, a clear plan, steady work and regular, transparent reports.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "SEO builds over time. You can often expect to wait a few months before seeing clear changes, and it depends on your competition, your website's age and its current condition. We share progress along the way.",
  },
  {
    q: "What is the difference between SEO and paid ads?",
    a: "Paid ads bring visitors while you pay for them. SEO builds lasting visibility in search results. Many businesses use both: ads for quick results and SEO for steady growth.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your website link and, if you have them, access to Google Search Console and analytics. We begin with an audit before changing anything.",
  },
  {
    q: "Can you work on a website you did not build?",
    a: "Yes. We can audit and improve an existing website. If it has deeper technical problems, we can also fix or rebuild parts of it.",
  },
  {
    q: "What reports will I get?",
    a: "Regular reports that show what we did, how your search visibility and organic traffic are changing, and what comes next.",
  },
  {
    q: "How much does SEO cost?",
    a: "It depends on your website, your competition and your goals, so we give a quote after a short audit. Contact us and we will suggest a plan that fits.",
  },
];