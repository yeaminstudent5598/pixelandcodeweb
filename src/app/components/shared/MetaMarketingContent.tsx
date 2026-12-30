"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Copy,
  Globe,
  MapPin,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  Palette,
  Phone,
  ServerCog,
  ShoppingCart,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FAQS, SERVICES } from "@/lib/metaMarketingData";
import { packageData } from "@/lib/packagesData";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/webServiceData";

/* ─────────────────────────────────────────────
   Brand blue (light blue gradient — no dark blue)
───────────────────────────────────────────── */
const BLUE_GRADIENT = "linear-gradient(180deg, #38bdf8 0%, #3b82f6 100%)";
const BLUE_GRADIENT_H = "linear-gradient(90deg, #0ea5e9 0%, #3b82f6 100%)";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SERVICE_ICON: Record<string, LucideIcon> = {
  lead: Target,
  sales: ShoppingCart,
  awareness: Megaphone,
  retarget: Users,
  tracking: ServerCog,
  creative: Palette,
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

/* number count kore bodlabe */
function AnimatedNumber({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    if (reduce) {
      from.current = value;
      setDisplay(value);
      return;
    }
    const c = animate(from.current, value, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (v) => {
        from.current = v;
        setDisplay(Math.round(v));
      },
    });
    return () => c.stop();
  }, [value, reduce]);

  return <>{display}</>;
}

/* ═════════════════════════════════════════════
   HERO ANIMATION — "Audience Layers"
   72 jon manush. Layer on korle audience chhoto hoy,
   ad shudhu matching lok der kache pouchay.
   (2026: interest layer nei, kintu location, age,
   website visitors ar lookalike ache)
═════════════════════════════════════════════ */
const LAYERS: { label: string; hint: string; Icon: LucideIcon }[] = [
  { label: "Location", hint: "Show ads only to people in your area", Icon: MapPin },
  { label: "Age 22–35", hint: "Choose the age range of your customers", Icon: Users },
  {
    label: "Website visitors",
    hint: "Custom audience built from your Meta Pixel",
    Icon: MousePointerClick,
  },
  {
    label: "Lookalike",
    hint: "New people similar to your best customers",
    Icon: Copy,
  },
];

/* autoplay: ekta ekta kore layer on hoy */
const STEPS: boolean[][] = [
  [false, false, false, false],
  [true, false, false, false],
  [true, true, false, false],
  [true, true, true, false],
  [true, true, true, true],
];

const hash = (i: number, f: number) => {
  const s = Math.sin((i + 1) * 12.9898 + (f + 1) * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

const PEOPLE = Array.from({ length: 72 }, (_, i) => ({
  i,
  loc: hash(i, 0) < 0.72,
  age: hash(i, 1) < 0.66,
  cust: hash(i, 2) < 0.3,
  look: hash(i, 3) < 0.38,
}));

/* location + age shobai ke chhoto kore; custom/lookalike hole tar moddhe kono ekta match korle */
const passes = (p: (typeof PEOPLE)[number], layers: boolean[]) => {
  const [loc, age, cust, look] = layers;
  const src = cust || look;
  return (
    (!loc || p.loc) &&
    (!age || p.age) &&
    (!src || (cust && p.cust) || (look && p.look))
  );
};

type PState = "idle" | "match" | "dim";

const TONE: Record<PState, string> = {
  idle: "text-slate-400 dark:text-white/35",
  match: "text-sky-500 dark:text-sky-300",
  dim: "text-slate-300 dark:text-white/15",
};
const POSE: Record<PState, string> = {
  idle: "scale-100 opacity-100",
  match: "scale-110 opacity-100",
  dim: "scale-75 opacity-50",
};

const Person = memo(function Person({
  state,
  ping,
  delay,
}: {
  state: PState;
  ping: boolean;
  delay: number;
}) {
  return (
    <span className="relative flex aspect-square items-center justify-center">
      {ping && (
        <span
          aria-hidden="true"
          className="mm-ping absolute inset-[6%] rounded-full border border-sky-400/70"
          style={{ animationDelay: `${(delay % 1400) / 1000}s` }}
        />
      )}
      <svg
        viewBox="0 0 16 16"
        className={`relative h-[78%] w-[78%] fill-current transition-all duration-500 ease-out ${TONE[state]} ${POSE[state]}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        <circle cx="8" cy="5" r="3" />
        <path d="M2.5 14c0-3 2.5-5 5.5-5s5.5 2 5.5 5z" />
      </svg>
    </span>
  );
});

function AudienceDemo() {
  const reduce = !!useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const seen = useInView(rootRef, { margin: "-10% 0px" });

  const [tabVisible, setTabVisible] = useState(true);
  const [layers, setLayers] = useState<boolean[]>(STEPS[0]);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  /* reduced motion: shob layer on kora final frame */
  useEffect(() => {
    if (reduce) {
      setAuto(false);
      setLayers([true, true, true, true]);
    }
  }, [reduce]);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /* autoplay loop */
  useEffect(() => {
    if (!auto || !seen || !tabVisible || reduce) return;
    const last = step === STEPS.length - 1;
    const t = setTimeout(
      () => {
        const next = last ? 0 : step + 1;
        setStep(next);
        setLayers(STEPS[next]);
      },
      last ? 3200 : 1900
    );
    return () => clearTimeout(t);
  }, [auto, seen, tabVisible, reduce, step]);

  const toggle = (i: number) => {
    setAuto(false);
    setLayers((prev) => prev.map((v, k) => (k === i ? !v : v)));
  };
  const replay = () => {
    setAuto(true);
    setStep(0);
    setLayers(STEPS[0]);
  };

  const matched = useMemo(() => PEOPLE.map((p) => passes(p, layers)), [layers]);
  const count = matched.filter(Boolean).length;
  const activeCount = layers.filter(Boolean).length;
  const anyLayer = activeCount > 0;

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label="Audience targeting demo"
      className="rounded-[28px] border border-slate-200 bg-white/80 p-3 shadow-[0_28px_70px_rgba(59,130,246,0.14)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none sm:p-4"
    >
      <style>{`
        @keyframes mmPing {
          0%   { transform: scale(0.7); opacity: 0.75; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        .mm-ping { animation: mmPing 2.2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .mm-ping { animation: none; opacity: 0; } }
      `}</style>

      {/* header */}
      <div className="flex items-center justify-between gap-3 px-2 pb-3 text-xs">
        <span className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
          </span>
          Audience targeting demo
        </span>
        <span className="hidden text-slate-400 dark:text-slate-500 sm:inline">
          Tap a layer to try it yourself
        </span>
      </div>

      {/* crowd + ad card */}
      <div className="grid gap-3 md:grid-cols-[1fr_190px]">
        <div
          aria-hidden="true"
          className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-[#0a1424]"
        >
          <div className="grid grid-cols-12 gap-0.5">
            {PEOPLE.map((p, idx) => {
              const on = matched[idx];
              const state: PState = !anyLayer ? "idle" : on ? "match" : "dim";
              return (
                <Person
                  key={p.i}
                  state={state}
                  ping={anyLayer && on && activeCount >= 2}
                  delay={(idx % 12) * 18 + Math.floor(idx / 12) * 22}
                />
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
          <div className="flex items-center gap-2">
            <span
              className="h-7 w-7 shrink-0 rounded-full"
              style={{ background: BLUE_GRADIENT }}
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-slate-800 dark:text-white">
                Your brand
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">Sponsored</p>
            </div>
          </div>

          <div
            className="relative mt-2.5 aspect-[4/3] overflow-hidden rounded-xl"
            style={{ background: "linear-gradient(135deg, #7dd3fc 0%, #38bdf8 45%, #3b82f6 100%)" }}
          >
            <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/25" />
            <span className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-white/20" />
            <span
              className="absolute bottom-2.5 left-3 text-sm font-semibold"
              style={{ color: "#ffffff" }}
            >
              New offer
            </span>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="truncate text-[10px] text-slate-500 dark:text-slate-400">
              yourbrand.com
            </span>
            <span className="shrink-0 rounded-md bg-sky-50 px-2 py-1 text-[10px] font-bold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
              Shop now
            </span>
          </div>

          <div className="mt-3 border-t border-slate-100 pt-2.5 text-center dark:border-white/10">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Delivered to
            </p>
            <p className="mt-0.5 text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
              <AnimatedNumber value={count} />
              <span className="ml-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                people
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* layer chips */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {LAYERS.map(({ label, hint, Icon }, i) => {
          const on = layers[i];
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              title={hint}
              onClick={() => toggle(i)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-sky-400 ${
                on
                  ? ""
                  : "border border-slate-300 bg-white/70 text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-white/20 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-400/60"
              }`}
              style={
                on
                  ? {
                      background: BLUE_GRADIENT_H,
                      color: "#ffffff",
                      border: "1px solid rgba(255,255,255,0.55)",
                      boxShadow: "0 8px 20px rgba(59,130,246,0.30)",
                    }
                  : undefined
              }
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          );
        })}

        {!auto && !reduce && (
          <button
            type="button"
            onClick={replay}
            className="ml-auto text-xs font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-sky-300"
          >
            Replay demo
          </button>
        )}
      </div>

      <p
        aria-live="polite"
        className="mt-3 px-1 text-xs text-slate-500 dark:text-slate-400"
      >
        {anyLayer ? (
          <>
            <span className="font-semibold text-slate-800 dark:text-white">
              {count} of {PEOPLE.length}
            </span>{" "}
            people match your layers, and your ad reaches them.
          </>
        ) : (
          "Without targeting, your ad is shown to everyone. Add a layer to narrow it down."
        )}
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
      aria-labelledby="mm-hero-title"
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
            Facebook &amp; Instagram ads in Bangladesh
          </motion.span>

          <motion.h1
            id="mm-hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mt-6 text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-slate-900 dark:text-white sm:text-5xl lg:text-[52px] xl:text-[56px]"
          >
            Meta marketing that puts your ads in front of the{" "}
            <GradientText>right people</GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="mt-7 max-w-[540px] text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-[17px] sm:leading-8"
          >
            We run Facebook and Instagram ad campaigns for leads, sales and
            brand awareness, with proper tracking, smart audiences and clear
            reports.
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
              Get a free consultation
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                color="#ffffff"
              />
            </Link>
            <Link
              href="/packages"
              className={`inline-flex items-center rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${ghostBtn}`}
            >
              See plans
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            {["Pixel and Conversions API tracking", "Plans with ad credit included"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-sky-500" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* right */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          className="mx-auto w-full max-w-[660px] lg:mx-0 lg:ml-auto"
        >
          <AudienceDemo />
        </motion.div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════
   Tracking flow
═════════════════════════════════════════════ */
const FLOW: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Globe, title: "Your website", text: "Visitors, enquiries and orders" },
  { Icon: MousePointerClick, title: "Meta Pixel", text: "Events from the browser" },
  { Icon: ServerCog, title: "Conversions API", text: "Events from your server" },
  { Icon: Target, title: "Meta Ads", text: "Finds more people like your buyers" },
];

/* ═════════════════════════════════════════════
   Main
═════════════════════════════════════════════ */
export function MetaMarketingContent() {
  const plans = packageData.facebook.monthly;

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full bg-white dark:bg-[#050b16]">
        <Hero />

        {/* ═════════ SERVICES ═════════ */}
        <section aria-labelledby="mm-services-title" className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="mm-services-title"
              eyebrow="What we run"
              title={
                <>
                  Meta campaigns for <GradientText>every goal</GradientText>
                </>
              }
              text="Whether you need leads, sales or more people who know your brand, we plan the campaign around that goal."
            />

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SERVICES.map((s) => {
                const Icon = SERVICE_ICON[s.key] ?? Target;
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
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500" />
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

        {/* ═════════ TRACKING FIRST ═════════ */}
        <section
          aria-labelledby="mm-data-title"
          className="bg-slate-50/70 py-16 dark:bg-white/[0.02] md:py-24"
        >
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="mm-data-title"
              eyebrow="Tracking first"
              title={
                <>
                  Great ads start with <GradientText>good data</GradientText>
                </>
              }
              text="Meta increasingly picks audiences with AI, so the quality of your tracking data matters more than ever. We set up the Pixel and the Conversions API together, so Meta can learn who really buys."
            />

            <motion.ol
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="grid gap-4 md:grid-cols-4"
            >
              {FLOW.map(({ Icon, title, text }, i) => (
                <motion.li
                  key={title}
                  variants={fade}
                  className="relative rounded-3xl border border-slate-200 bg-white p-6 text-center dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <span
                    className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: BLUE_GRADIENT }}
                  >
                    <Icon className="h-6 w-6" color="#ffffff" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{text}</p>
                  {i < FLOW.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-3.5 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-white p-1 text-sky-500 shadow md:block dark:bg-[#0b1626]"
                    />
                  )}
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </section>

        {/* ═════════ PLANS (packagesData theke) ═════════ */}
        <section aria-labelledby="mm-plans-title" className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="mm-plans-title"
              eyebrow="Pricing"
              title={
                <>
                  Facebook Ads <GradientText>plans</GradientText>
                </>
              }
              text="Clear monthly plans with ad credit included. Pick one, or ask for a custom plan."
            />

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="grid gap-5 md:grid-cols-3"
            >
              {plans.map((p) => (
                <motion.li
                  key={p.nameEn}
                  variants={fade}
                  className={`rounded-3xl border bg-white/80 p-6 backdrop-blur-md dark:bg-white/[0.04] ${
                    p.popular
                      ? "border-sky-400 shadow-[0_18px_44px_rgba(59,130,246,0.16)]"
                      : "border-slate-200 dark:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {p.nameEn}
                    </h3>
                    {p.popular && (
                      <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    ${p.price}
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      /mo
                    </span>
                  </p>
                  <ul className="mt-5 space-y-2">
                    {p.featuresEn.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/packages"
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                style={primaryBtn}
              >
                Compare all plans
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  color="#ffffff"
                />
              </Link>
              <Link
                href="/digital-marketing"
                className={`inline-flex items-center rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${ghostBtn}`}
              >
                Full digital marketing
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════ FAQ (native details, crawlable) ═════════ */}
        <section
          aria-labelledby="mm-faq-title"
          className="bg-slate-50/70 py-16 dark:bg-white/[0.02] md:py-24"
        >
          <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
            <SectionHead
              id="mm-faq-title"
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
          aria-labelledby="mm-cta-title"
          className="px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24 lg:px-12"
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
                id="mm-cta-title"
                className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
                style={{ color: "#ffffff", textWrap: "balance" }}
              >
                Ready to reach the right people?
              </h2>
              <p
                className="mx-auto mt-3 max-w-xl text-[15px] leading-7"
                style={{ color: "rgba(255,255,255,0.92)" }}
              >
                Tell us about your business and goal. We will suggest a clear
                plan and what to expect.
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
                  Free consultation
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

export default MetaMarketingContent;