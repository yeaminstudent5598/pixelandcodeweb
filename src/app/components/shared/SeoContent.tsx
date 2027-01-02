"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  Link2,
  MessageCircle,
  Pencil,
  Phone,
  Search,
  ServerCog,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  DONT_LIST,
  DO_LIST,
  FAQS,
  PROCESS,
  SERVICES,
} from "@/lib/seoData";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/webServiceData";

/* ─────────────────────────────────────────────
   Brand blue (light blue gradient — no dark blue)
───────────────────────────────────────────── */
const BLUE_GRADIENT = "linear-gradient(180deg, #38bdf8 0%, #3b82f6 100%)";
const BLUE_GRADIENT_H = "linear-gradient(90deg, #0ea5e9 0%, #3b82f6 100%)";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SERVICE_ICON: Record<string, LucideIcon> = {
  keywords: Search,
  onpage: FileText,
  technical: ServerCog,
  offpage: Link2,
  content: Pencil,
  reporting: TrendingUp,
};

/* ─────────────────────────────────────────────
   Section animation + shared bits
───────────────────────────────────────────── */
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const inView = { once: true, margin: "-60px" } as const;

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-clip-text text-transparent" style={{ backgroundImage: BLUE_GRADIENT_H }}>
    {children}
  </span>
);

function SectionHead({
  id,
  eyebrow,
  title,
  text,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
}) {
  return (
    <motion.div
      variants={fade}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      className="mx-auto mb-12 max-w-2xl text-center md:mb-14"
    >
      <span className="inline-flex items-center rounded-full border border-[rgba(56,189,248,0.45)] bg-[rgba(255,255,255,0.75)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-700 backdrop-blur-md dark:border-[rgba(56,189,248,0.35)] dark:bg-[rgba(56,189,248,0.12)] dark:text-sky-200">
        {eyebrow}
      </span>
      <h2
        id={id}
        className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white md:text-4xl"
        style={{ textWrap: "balance" }}
      >
        {title}
      </h2>
      {text && (
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-7 text-slate-600 dark:text-slate-400">
          {text}
        </p>
      )}
    </motion.div>
  );
}

const primaryBtn: React.CSSProperties = {
  background: BLUE_GRADIENT_H,
  color: "#ffffff",
  border: "1px solid rgba(255,255,255,0.6)",
  boxShadow: "0 10px 28px rgba(59,130,246,0.38), inset 0 1px 0 rgba(255,255,255,0.45)",
};

const ghostBtn =
  "border border-slate-300 bg-white/70 text-slate-800 hover:border-sky-400 hover:text-sky-600 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-sky-400/60 dark:hover:text-sky-300";

/* ═════════════════════════════════════════════
   HERO ANIMATION — "Rank Climb"
   Tomar listing 5 number theke shuru kore.
   Prottek SEO kaj korle listing bhalo hoy ar upore uthe.
   (Illustration: asol result alada hoy, keu guarantee dite pare na)
═════════════════════════════════════════════ */
const QUERY = "best cake shop in Dhaka";
const STEP_LABELS = ["Start", "Keywords", "On-page", "Technical", "Content"];

const TITLES = [
  "Home",
  "Cake Shop in Dhaka",
  "Best Cake Shop in Dhaka | Your Business",
];
const DESCS = [
  "Welcome to our website.",
  "Fresh custom cakes baked daily with fast delivery across Dhaka.",
];
const SITELINKS = ["Menu", "Order online", "Custom cakes"];

type Comp = { id: string; d: number; t: number; s1: number; s2: number };
const COMPETITORS: Comp[] = [
  { id: "a", d: 18, t: 62, s1: 88, s2: 54 },
  { id: "b", d: 22, t: 48, s1: 80, s2: 62 },
  { id: "c", d: 16, t: 70, s1: 92, s2: 46 },
  { id: "d", d: 20, t: 55, s1: 76, s2: 58 },
];

type Row = { key: string; you: true } | { key: string; you: false; c: Comp };

function SkeletonRow({ c }: { c: Comp }) {
  return (
    <div className="min-w-0 flex-1 space-y-2" aria-hidden="true">
      <div className="flex items-center gap-2">
        <span className="h-4 w-4 rounded-full bg-slate-200 dark:bg-white/15" />
        <span
          className="h-2 rounded-full bg-slate-200 dark:bg-white/15"
          style={{ width: `${c.d}%` }}
        />
      </div>
      <span
        className="block h-3 rounded-full bg-slate-300 dark:bg-white/25"
        style={{ width: `${c.t}%` }}
      />
      <span
        className="block h-2 rounded-full bg-slate-200 dark:bg-white/12"
        style={{ width: `${c.s1}%` }}
      />
      <span
        className="block h-2 rounded-full bg-slate-200 dark:bg-white/12"
        style={{ width: `${c.s2}%` }}
      />
    </div>
  );
}

function YouRow({ value }: { value: number }) {
  const titleIdx = Math.min(value, 2);
  const descIdx = value >= 2 ? 1 : 0;

  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
        <span
          className="h-4 w-4 shrink-0 rounded-full"
          style={{ background: BLUE_GRADIENT }}
        />
        <span className="truncate">yourbusiness.com.bd</span>
        <span className="rounded-full bg-sky-100 px-1.5 py-0.5 text-[9px] font-bold text-sky-700 dark:bg-sky-400/20 dark:text-sky-200">
          You
        </span>
      </div>

      <motion.p
        key={`t${titleIdx}`}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-1 truncate text-[13px] font-semibold text-sky-700 dark:text-sky-300"
      >
        {TITLES[titleIdx]}
      </motion.p>

      <motion.p
        key={`d${descIdx}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="truncate text-[11px] text-slate-500 dark:text-slate-400"
      >
        {DESCS[descIdx]}
      </motion.p>

      <div className="mt-0.5 min-h-[16px] text-[10px]">
        {value === 3 && (
          <motion.span
            key="stars"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-slate-500 dark:text-slate-400"
          >
            <span className="tracking-widest text-amber-400">★★★★★</span> Rated by
            customers
          </motion.span>
        )}
        {value >= 4 && (
          <motion.span
            key="links"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-x-3 font-medium text-sky-600 dark:text-sky-300"
          >
            {SITELINKS.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </motion.span>
        )}
      </div>
    </div>
  );
}

function SerpDemo() {
  const reduce = !!useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const seen = useInView(rootRef, { margin: "-10% 0px" });

  const [tabVisible, setTabVisible] = useState(true);
  const [value, setValue] = useState(0);
  const [auto, setAuto] = useState(true);
  const [typed, setTyped] = useState(0);

  const typingDone = typed >= QUERY.length;
  const ourRank = 5 - value;

  /* reduced motion: final frame static */
  useEffect(() => {
    if (reduce) {
      setAuto(false);
      setValue(4);
      setTyped(QUERY.length);
    }
  }, [reduce]);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /* query akkhor kore type hoy */
  useEffect(() => {
    if (reduce || !seen || typingDone) return;
    const t = setTimeout(() => setTyped((n) => n + 1), 55);
    return () => clearTimeout(t);
  }, [reduce, seen, typed, typingDone]);

  /* autoplay: ekta ekta step, shesh e hold kore abar shuru */
  useEffect(() => {
    if (!auto || !seen || !tabVisible || reduce || !typingDone) return;
    const t = setTimeout(
      () => setValue((v) => (v < 4 ? v + 1 : 0)),
      value < 4 ? 1500 : 3400
    );
    return () => clearTimeout(t);
  }, [auto, seen, tabVisible, reduce, typingDone, value]);

  const rows: Row[] = [];
  let oi = 0;
  for (let r = 1; r <= 5; r++) {
    if (r === ourRank) {
      rows.push({ key: "you", you: true });
    } else {
      const c = COMPETITORS[oi++];
      rows.push({ key: c.id, you: false, c });
    }
  }

  const onSlide = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAuto(false);
    setTyped(QUERY.length);
    setValue(Number(e.target.value));
  };
  const replay = () => {
    setAuto(true);
    setValue(0);
  };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label="SEO demo: as each SEO task is completed, a business listing moves up in the search results. This is an illustration only."
      className="rounded-[28px] border border-slate-200 bg-white/80 p-3 shadow-[0_28px_70px_rgba(59,130,246,0.14)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none sm:p-4"
    >
      {/* search bar */}
      <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 dark:border-white/15 dark:bg-white/5">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
        <span className="min-w-0 flex-1 truncate text-sm text-slate-800 dark:text-slate-100">
          {QUERY.slice(0, typed)}
          {!typingDone && (
            <span className="ml-px inline-block h-4 w-[2px] translate-y-[3px] animate-pulse bg-sky-500" />
          )}
        </span>
        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-300">
          Illustration
        </span>
      </div>

      {/* results */}
      <ul className="mt-3 space-y-1.5">
        {rows.map((row, idx) => (
          <motion.li
            key={row.key}
            layout="position"
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className={`flex h-[86px] items-center gap-3 rounded-xl border px-3 ${
              row.you
                ? "border-sky-300 bg-sky-50/70 dark:border-sky-400/50 dark:bg-sky-400/10"
                : "border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.03]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                row.you ? "" : "bg-slate-100 text-slate-400 dark:bg-white/10 dark:text-slate-500"
              }`}
              style={row.you ? { background: BLUE_GRADIENT, color: "#ffffff" } : undefined}
            >
              {idx + 1}
            </span>
            {row.you ? <YouRow value={value} /> : <SkeletonRow c={row.c} />}
          </motion.li>
        ))}
      </ul>

      {/* slider */}
      <div className="mt-4 px-5">
        <input
          type="range"
          min={0}
          max={4}
          step={1}
          value={value}
          onChange={onSlide}
          aria-label="SEO work completed"
          aria-valuetext={`${STEP_LABELS[value]}: your listing is in position ${ourRank}`}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-sky-500 dark:bg-white/10"
        />
        <div className="relative mt-2 h-4 text-[10px] font-semibold">
          {STEP_LABELS.map((l, i) => (
            <span
              key={l}
              className={`absolute -translate-x-1/2 whitespace-nowrap transition-colors duration-300 ${
                i <= value
                  ? "text-sky-600 dark:text-sky-300"
                  : "text-slate-400 dark:text-slate-500"
              }`}
              style={{ left: `${i * 25}%` }}
            >
              {l}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 px-1">
        <p aria-live="polite" className="text-xs text-slate-600 dark:text-slate-300">
          Your listing:{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            position {ourRank}
          </span>
        </p>
        {!auto && !reduce && (
          <button
            type="button"
            onClick={replay}
            className="text-xs font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-sky-300"
          >
            Replay demo
          </button>
        )}
      </div>

      <p className="mt-2 px-1 text-[11px] leading-5 text-slate-400 dark:text-slate-500">
        Illustration only. Real results vary, and no one can guarantee rankings.
      </p>
    </div>
  );
}

/* ═════════════════════════════════════════════
   HERO
═════════════════════════════════════════════ */
function Hero() {
  return (
    <section
      aria-labelledby="seo-hero-title"
      className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[1000px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(56,189,248,0.16) 0%, rgba(56,189,248,0) 70%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-12">
        {/* left */}
        <div className="max-w-[620px]">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.45)] bg-[rgba(255,255,255,0.75)] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-sky-700 backdrop-blur-md dark:border-[rgba(56,189,248,0.35)] dark:bg-[rgba(56,189,248,0.12)] dark:text-sky-200"
          >
            SEO services in Bangladesh
          </motion.span>

          <motion.h1
            id="seo-hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mt-6 text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-slate-900 dark:text-white sm:text-5xl lg:text-[52px] xl:text-[56px]"
          >
            SEO that helps customers <GradientText>find your business</GradientText> on
            Google
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="mt-7 max-w-[540px] text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-[17px] sm:leading-8"
          >
            We improve your website's content, technical health and authority
            step by step, so the right people can find you in search. No
            shortcuts and no spam.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
              style={primaryBtn}
            >
              Get a website audit
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                color="#ffffff"
              />
            </Link>
            <Link
              href="#seo-promise"
              className={`inline-flex items-center rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${ghostBtn}`}
            >
              Our approach
            </Link>
          </motion.div>
        </div>

        {/* right */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          className="mx-auto w-full max-w-[600px] lg:mx-0 lg:ml-auto"
        >
          <SerpDemo />
        </motion.div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════
   Main
═════════════════════════════════════════════ */
export function SeoContent() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full bg-white dark:bg-[#050b16]">
        <Hero />

        {/* ═════════ SERVICES ═════════ */}
        <section aria-labelledby="seo-services-title" className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="seo-services-title"
              eyebrow="What we do"
              title={
                <>
                  Everything your website needs to <GradientText>be found</GradientText>
                </>
              }
              text="SEO has a few parts that work together. We cover all of them, in the order that helps you most."
            />

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SERVICES.map((s) => {
                const Icon = SERVICE_ICON[s.key] ?? Search;
                return (
                  <motion.li
                    key={s.key}
                    variants={fade}
                    className="group flex flex-col rounded-3xl border border-slate-200 bg-white/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_18px_44px_rgba(59,130,246,0.12)] dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-sky-400/50"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-400/10">
                      <Icon className="h-5 w-5 text-sky-600 dark:text-sky-300" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {s.description}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <Check className="h-4 w-4 shrink-0 text-sky-500" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {s.href && (
                      <Link
                        href={s.href}
                        className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-300"
                      >
                        Learn more
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </section>

        {/* ═════════ PROMISE ═════════ */}
        <section
          id="seo-promise"
          aria-labelledby="seo-promise-title"
          className="scroll-mt-24 bg-slate-50/70 py-16 dark:bg-white/[0.02] md:py-24"
        >
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="seo-promise-title"
              eyebrow="Our approach"
              title={
                <>
                  Our promise, in <GradientText>plain words</GradientText>
                </>
              }
              text="Google itself says no one can guarantee a #1 ranking. So we do not promise it. We promise honest work you can see."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2"
            >
              <motion.div
                variants={fade}
                className="rounded-3xl border border-sky-200 bg-white p-6 dark:border-sky-400/30 dark:bg-white/[0.04]"
              >
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  What we do
                </h3>
                <ul className="mt-5 space-y-3">
                  {DO_LIST.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700 dark:text-slate-300"
                    >
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ background: BLUE_GRADIENT }}
                      >
                        <Check className="h-3 w-3" color="#ffffff" strokeWidth={3.5} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                variants={fade}
                className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  What we never do
                </h3>
                <ul className="mt-5 space-y-3">
                  {DONT_LIST.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-400/15">
                        <X
                          className="h-3 w-3 text-rose-600 dark:text-rose-300"
                          strokeWidth={3.5}
                        />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ═════════ PROCESS ═════════ */}
        <section aria-labelledby="seo-process-title" className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="seo-process-title"
              eyebrow="How we work"
              title={
                <>
                  A clear, <GradientText>step-by-step</GradientText> process
                </>
              }
              text="SEO is steady work, not a one-time trick. Here is how we go about it."
            />

            <motion.ol
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="grid gap-10 md:grid-cols-4 md:gap-6"
            >
              {PROCESS.map((s, i) => (
                <motion.li key={s.title} variants={fade}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-sky-400 bg-white text-sm font-bold text-sky-600 dark:bg-[#050b16] dark:text-sky-300">
                      {i + 1}
                    </span>
                    {i < PROCESS.length - 1 && (
                      <span className="hidden h-px flex-1 bg-gradient-to-r from-sky-300 to-transparent md:block" />
                    )}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {s.desc}
                  </p>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </section>

        {/* ═════════ RELATED ═════════ */}
        <section
          aria-labelledby="seo-related-title"
          className="bg-slate-50/70 py-16 dark:bg-white/[0.02] md:py-20"
        >
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <h2
              id="seo-related-title"
              className="mb-8 text-center text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
            >
              Works best together with
            </h2>
            <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
              {[
                {
                  href: "/web-service",
                  title: "Web Development",
                  text: "A fast, well-built website is the base of good SEO.",
                },
                {
                  href: "/meta-marketing",
                  title: "Meta Marketing",
                  text: "Paid ads for quicker results while SEO builds up.",
                },
                {
                  href: "/digital-marketing",
                  title: "Digital Marketing",
                  text: "One plan that connects all your marketing.",
                },
              ].map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-sky-400/50"
                  >
                    <span>
                      <span className="block text-base font-semibold text-slate-900 dark:text-white">
                        {r.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-slate-500 dark:text-slate-400">
                        {r.text}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═════════ FAQ (native details, crawlable) ═════════ */}
        <section aria-labelledby="seo-faq-title" className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
            <SectionHead
              id="seo-faq-title"
              eyebrow="FAQ"
              title={
                <>
                  Frequently asked <GradientText>questions</GradientText>
                </>
              }
            />
            <div className="space-y-3">
              {FAQS.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-md transition-colors open:border-sky-300 dark:border-white/10 dark:bg-white/[0.04] dark:open:border-sky-400/50"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-base font-semibold text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:text-white [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-sky-500 transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 text-[15px] leading-7 text-slate-600 dark:text-slate-400">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ FINAL CTA ═════════ */}
        <section
          aria-labelledby="seo-cta-title"
          className="px-5 pb-20 sm:px-8 md:pb-28 lg:px-12"
        >
          <div
            className="relative mx-auto w-full max-w-[1400px] overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-10 md:py-16"
            style={{
              background: "linear-gradient(135deg, #38bdf8 0%, #3b82f6 100%)",
              border: "1px solid rgba(255,255,255,0.55)",
              boxShadow:
                "0 24px 60px rgba(59,130,246,0.30), inset 0 1px 0 rgba(255,255,255,0.5)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0) 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full"
              style={{ border: "40px solid rgba(255,255,255,0.14)" }}
            />

            <div className="relative mx-auto max-w-2xl">
              <h2
                id="seo-cta-title"
                className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
                style={{ color: "#ffffff", textWrap: "balance" }}
              >
                Want to know how your website is doing in search?
              </h2>
              <p
                className="mx-auto mt-3 max-w-xl text-[15px] leading-7"
                style={{ color: "rgba(255,255,255,0.92)" }}
              >
                Send us your website link. We will review it and tell you, in
                plain words, what is holding it back and what to do first.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "#ffffff",
                    color: "#1d6fd8",
                    boxShadow: "0 12px 30px rgba(15,23,42,0.20)",
                  }}
                >
                  Get a website audit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "rgba(255,255,255,0.18)",
                    color: "#ffffff",
                    border: "1px solid rgba(255,255,255,0.55)",
                  }}
                >
                  <Phone className="h-4 w-4" color="#ffffff" />
                  {PHONE_DISPLAY}
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "rgba(255,255,255,0.18)",
                    color: "#ffffff",
                    border: "1px solid rgba(255,255,255,0.55)",
                  }}
                >
                  <MessageCircle className="h-4 w-4" color="#ffffff" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}

export default SeoContent;