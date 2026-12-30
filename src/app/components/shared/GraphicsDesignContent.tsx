"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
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
  CheckCircle2,
  ChevronDown,
  Hexagon,
  Layers,
  Megaphone,
  MessageCircle,
  Package,
  Palette,
  PenTool,
  Phone,
  Printer,
  Share2,
  Type,
  type LucideIcon,
} from "lucide-react";
import { FAQS, PROCESS, SERVICES } from "@/lib/graphicsDesignData";
import { packageData } from "@/lib/packagesData";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/webServiceData";

/* ─────────────────────────────────────────────
   Brand blue (light blue gradient — no dark blue)
───────────────────────────────────────────── */
const BLUE_GRADIENT = "linear-gradient(180deg, #38bdf8 0%, #3b82f6 100%)";
const BLUE_GRADIENT_H = "linear-gradient(90deg, #0ea5e9 0%, #3b82f6 100%)";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SERVICE_ICON: Record<string, LucideIcon> = {
  logo: Hexagon,
  social: Share2,
  print: Printer,
  packaging: Package,
  ads: Megaphone,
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
   HERO ANIMATION — "Brand Builder"
   Pen diye logo ankhe -> color -> wordmark -> card, post, label e apply.
   Swatch e click korle pura brand ekshathe recolor hoy.
═════════════════════════════════════════════ */
const PALETTE = [
  { name: "Sky", b1: "#38bdf8", b2: "#3b82f6" },
  { name: "Emerald", b1: "#6ee7b7", b2: "#059669" },
  { name: "Violet", b1: "#c4b5fd", b2: "#7c3aed" },
  { name: "Orange", b1: "#fdba74", b2: "#ea580c" },
  { name: "Rose", b1: "#fda4af", b2: "#e11d48" },
];

/* phase 0 Draw, 1 Color, 2 Type, 3 Apply : koto ms thakbe */
const DUR = [2900, 1400, 1700, 4300];

const TOOLS: { Icon: LucideIcon; label: string }[] = [
  { Icon: PenTool, label: "Draw" },
  { Icon: Palette, label: "Color" },
  { Icon: Type, label: "Type" },
  { Icon: Layers, label: "Apply" },
];

const HEX = "M50 6 L88 28 L88 72 L50 94 L12 72 L12 28 Z";
const FACES = [
  { k: "top", d: "M50 6 L88 28 L50 50 L12 28 Z", fill: "var(--b1)", o: 1 },
  { k: "left", d: "M12 28 L50 50 L50 94 L12 72 Z", fill: "var(--b2)", o: 0.8 },
  { k: "right", d: "M88 28 L88 72 L50 94 L50 50 Z", fill: "var(--b2)", o: 1 },
];
const VERTS: [number, number][] = [
  [50, 6],
  [88, 28],
  [88, 72],
  [50, 94],
  [12, 72],
  [12, 28],
];
const DRAW_S = 2.2;

const BRAND_GRADIENT = "linear-gradient(135deg, var(--b1), var(--b2))";
const BRAND_GRADIENT_H = "linear-gradient(90deg, var(--b1), var(--b2))";

/* static mark (mockup gulo te) */
function Mark({ mono = false, className = "" }: { mono?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      {FACES.map((f) => (
        <path
          key={f.k}
          d={f.d}
          style={{ fill: mono ? "#ffffff" : f.fill }}
          opacity={mono ? (f.k === "top" ? 0.55 : f.k === "left" ? 0.8 : 1) : f.o}
          stroke={mono ? "none" : "#ffffff"}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/* pen diye ankha mark */
function DrawnMark({ phase }: { phase: number }) {
  const filled = phase >= 1;
  const selected = phase === 1 || phase === 2;

  return (
    <svg
      viewBox="-8 -8 116 116"
      aria-hidden="true"
      className="h-full w-full overflow-visible text-slate-700"
    >
      {/* faces */}
      {FACES.map((f, i) => (
        <motion.path
          key={f.k}
          d={f.d}
          style={{ fill: f.fill, stroke: "#ffffff", strokeWidth: 1.6, strokeLinejoin: "round" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: filled ? f.o : 0 }}
          transition={{ duration: 0.6, delay: filled ? i * 0.14 : 0 }}
        />
      ))}

      {/* outline (pen diye ankha) */}
      <motion.path
        d={HEX}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 1 }}
        animate={{ pathLength: 1, opacity: filled ? 0 : 1 }}
        transition={{
          pathLength: { duration: DRAW_S, ease: "linear" },
          opacity: { duration: 0.5 },
        }}
      />
      <motion.path
        d="M50 50 L50 94 M50 50 L12 28 M50 50 L88 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 1 }}
        animate={{ pathLength: 1, opacity: filled ? 0 : 1 }}
        transition={{
          pathLength: { duration: 0.7, delay: DRAW_S, ease: "easeOut" },
          opacity: { duration: 0.5 },
        }}
      />

      {/* anchor points */}
      {[...VERTS, [50, 50] as [number, number]].map(([x, y], i) => (
        <motion.rect
          key={i}
          x={x - 2.6}
          y={y - 2.6}
          width={5.2}
          height={5.2}
          rx={0.8}
          fill="#ffffff"
          stroke="#0ea5e9"
          strokeWidth={1.2}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: phase >= 2 ? 0 : 1,
            opacity: phase >= 2 ? 0 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 18,
            delay: phase >= 2 ? 0 : i < 6 ? (i / 6) * DRAW_S : DRAW_S + 0.2,
          }}
        />
      ))}

      {/* selection box */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: selected ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      >
        <rect
          x={12}
          y={6}
          width={76}
          height={88}
          fill="none"
          stroke="#0ea5e9"
          strokeWidth={0.9}
          strokeDasharray="3 3"
        />
        {[
          [12, 6],
          [88, 6],
          [12, 94],
          [88, 94],
        ].map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x - 2.4}
            y={y - 2.4}
            width={4.8}
            height={4.8}
            fill="#ffffff"
            stroke="#0ea5e9"
            strokeWidth={1}
          />
        ))}
      </motion.g>

      {/* pen cursor */}
      <motion.g
        initial={{ x: 50, y: 6, opacity: 1 }}
        animate={{
          x: [50, 88, 88, 50, 12, 12, 50],
          y: [6, 28, 72, 94, 72, 28, 6],
          opacity: [1, 1, 1, 1, 1, 1, 0],
        }}
        transition={{
          duration: DRAW_S,
          ease: "linear",
          times: [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1],
        }}
      >
        <path
          d="M0 0 L0 12 L3.6 9.2 L6 14.4 L8.2 13.4 L5.8 8.2 L10.4 8 Z"
          fill="#0f172a"
          stroke="#ffffff"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

function BrandBuilder() {
  const reduce = !!useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const seen = useInView(rootRef, { margin: "-10% 0px" });

  const [tabVisible, setTabVisible] = useState(true);
  const [phase, setPhase] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [auto, setAuto] = useState(true);

  const c = PALETTE[colorIdx];
  const apply = phase >= 3;

  /* reduced motion: final frame static */
  useEffect(() => {
    if (reduce) {
      setAuto(false);
      setPhase(3);
    }
  }, [reduce]);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /* loop: Draw -> Color -> Type -> Apply -> (notun color) -> Draw */
  const active = seen && tabVisible && auto && !reduce;

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => {
      if (phase < 3) {
        setPhase(phase + 1);
      } else {
        setCycle((x) => x + 1);
        setColorIdx((i) => (i + 1) % PALETTE.length);
        setPhase(0);
      }
    }, DUR[phase]);
    return () => clearTimeout(t);
  }, [active, phase]);

  const pick = (i: number) => {
    setAuto(false);
    setColorIdx(i);
    setPhase(3);
  };
  const replay = () => {
    setAuto(true);
    setPhase(0);
    setCycle((x) => x + 1);
  };

  const vars = { "--b1": c.b1, "--b2": c.b2 } as CSSProperties;

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label="Brand design demo: a logo is drawn, colored and applied to a business card, a social post and a label. Choose a color to recolor the whole brand."
      className="rounded-[28px] border border-slate-200 bg-white/80 p-3 shadow-[0_28px_70px_rgba(59,130,246,0.14)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none sm:p-4"
    >
      <style>{`
        @property --b1 { syntax: '<color>'; inherits: true; initial-value: #38bdf8; }
        @property --b2 { syntax: '<color>'; inherits: true; initial-value: #3b82f6; }
        .gd-stage { transition: --b1 .7s ease, --b2 .7s ease; }
        .gd-dots {
          background-image: radial-gradient(rgba(100,116,139,0.28) 1px, transparent 1px);
          background-size: 18px 18px;
        }
        .dark .gd-dots {
          background-image: radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px);
        }
      `}</style>

      {/* toolbar */}
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <div className="flex items-center gap-1.5">
          {TOOLS.map(({ Icon, label }, i) => {
            const on = i === phase;
            return (
              <span
                key={label}
                aria-hidden="true"
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  on ? "" : "text-slate-400 dark:text-slate-500"
                }`}
                style={
                  on
                    ? {
                        background: BLUE_GRADIENT_H,
                        color: "#ffffff",
                        boxShadow: "0 6px 16px rgba(59,130,246,0.30)",
                      }
                    : undefined
                }
              >
                <Icon className="h-3.5 w-3.5" />
                <span className={on ? "inline" : "hidden sm:inline"}>{label}</span>
              </span>
            );
          })}
        </div>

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

      {/* stage */}
      <div
        aria-hidden="true"
        className="gd-stage gd-dots relative aspect-[5/4] w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-[#0a1424]"
        style={vars}
      >
        <div className="absolute inset-[5%] overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_rgba(15,23,42,0.12)]">
          {/* main mark + wordmark */}
          <div className="absolute left-1/2 top-[45%] w-[36%] -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{
                x: apply ? "-64%" : "0%",
                y: apply ? "-4%" : "0%",
                scale: apply ? 0.74 : 1,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              <div className="mx-auto aspect-square w-full">
                <DrawnMark key={cycle} phase={phase} />
              </div>

              <motion.div
                initial={false}
                animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 10 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mt-[7%] text-center"
              >
                <span
                  className="block bg-clip-text text-[clamp(10px,2vw,18px)] font-bold tracking-[0.22em] text-transparent"
                  style={{ backgroundImage: BRAND_GRADIENT_H }}
                >
                  YOUR BRAND
                </span>
                <span className="mt-1 block text-[clamp(7px,1.05vw,10px)] tracking-wide text-slate-400">
                  Design that stands out
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* social post */}
          <motion.div
            initial={false}
            animate={{
              opacity: apply ? 1 : 0,
              y: apply ? 0 : 24,
              rotate: apply ? -4 : 0,
              scale: apply ? 1 : 0.9,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 17, delay: apply ? 0.1 : 0 }}
            className="absolute left-[52%] top-[7%] aspect-square w-[36%] overflow-hidden rounded-lg shadow-[0_12px_28px_rgba(15,23,42,0.18)]"
            style={{ background: BRAND_GRADIENT }}
          >
            <Mark mono className="absolute left-1/2 top-[40%] h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2" />
            <span className="absolute bottom-[14%] left-[12%] h-[6%] w-[46%] rounded-full bg-white/90" />
            <span className="absolute bottom-[5%] left-[12%] h-[5%] w-[30%] rounded-full bg-white/55" />
          </motion.div>

          {/* business card */}
          <motion.div
            initial={false}
            animate={{
              opacity: apply ? 1 : 0,
              y: apply ? 0 : 28,
              rotate: apply ? 3 : 0,
              scale: apply ? 1 : 0.9,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 17, delay: apply ? 0.25 : 0 }}
            className="absolute left-[46%] top-[58%] aspect-[7/4] w-[44%] overflow-hidden rounded-md border border-slate-200 bg-white shadow-[0_12px_28px_rgba(15,23,42,0.16)]"
          >
            <Mark className="absolute left-[8%] top-[14%] h-[30%] w-[17%]" />
            <span className="absolute left-[8%] top-[56%] h-[7%] w-[40%] rounded-full bg-slate-300" />
            <span className="absolute left-[8%] top-[68%] h-[6%] w-[28%] rounded-full bg-slate-200" />
            <span
              className="absolute bottom-0 left-0 right-0 h-[12%]"
              style={{ background: BRAND_GRADIENT_H }}
            />
          </motion.div>

          {/* label / sticker */}
          <motion.div
            initial={false}
            animate={{
              opacity: apply ? 1 : 0,
              scale: apply ? 1 : 0.6,
              rotate: apply ? -8 : 0,
            }}
            transition={{ type: "spring", stiffness: 160, damping: 14, delay: apply ? 0.4 : 0 }}
            className="absolute left-[8%] top-[68%] aspect-square w-[17%] rounded-full shadow-[0_10px_24px_rgba(15,23,42,0.18)]"
            style={{ background: BRAND_GRADIENT }}
          >
            <span className="absolute inset-[8%] rounded-full border border-dashed border-white/70" />
            <Mark mono className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2" />
          </motion.div>
        </div>
      </div>

      {/* swatches */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Pick a color to recolor the whole brand
        </p>
        <div className="flex items-center gap-2" role="group" aria-label="Brand color">
          {PALETTE.map((p, i) => {
            const on = i === colorIdx;
            return (
              <button
                key={p.name}
                type="button"
                aria-label={`${p.name} brand color`}
                aria-pressed={on}
                onClick={() => pick(i)}
                className={`h-7 w-7 rounded-full outline-none transition-transform duration-200 hover:scale-110 focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  on ? "ring-2 ring-sky-500 ring-offset-2 ring-offset-white dark:ring-offset-[#0b1626]" : ""
                }`}
                style={{ background: `linear-gradient(135deg, ${p.b1}, ${p.b2})` }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════
   HERO
═════════════════════════════════════════════ */
function Hero() {
  return (
    <section
      aria-labelledby="gd-hero-title"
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
            Graphic design in Bangladesh
          </motion.span>

          <motion.h1
            id="gd-hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mt-6 text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-slate-900 dark:text-white sm:text-5xl lg:text-[52px] xl:text-[56px]"
          >
            Graphic design that makes your brand{" "}
            <motion.span
              className="bg-no-repeat"
              style={{
                backgroundImage:
                  "linear-gradient(transparent 62%, rgba(56,189,248,0.38) 62%, rgba(56,189,248,0.38) 92%, transparent 92%)",
                backgroundSize: "0% 100%",
              }}
              animate={{ backgroundSize: "100% 100%" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.8 }}
            >
              stand out
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="mt-7 max-w-[540px] text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-[17px] sm:leading-8"
          >
            Logos, brand identity, social media designs and print materials,
            designed to look consistent everywhere your customers find you.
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
              Start a design project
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
        </div>

        {/* right */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          className="mx-auto w-full max-w-[640px] lg:mx-0 lg:ml-auto"
        >
          <BrandBuilder />
        </motion.div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════
   Main
═════════════════════════════════════════════ */
export function GraphicsDesignContent() {
  const plans = packageData.graphics.monthly;

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full bg-white dark:bg-[#050b16]">
        <Hero />

        {/* ═════════ SERVICES ═════════ */}
        <section aria-labelledby="gd-services-title" className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="gd-services-title"
              eyebrow="What we design"
              title={
                <>
                  Design for <GradientText>every touchpoint</GradientText>
                </>
              }
              text="From your logo to your social media and print, we keep everything consistent so your brand is easy to recognise."
            />

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SERVICES.map((s) => {
                const Icon = SERVICE_ICON[s.key] ?? Palette;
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

              {/* last card: custom */}
              <motion.li
                variants={fade}
                className="flex flex-col justify-between rounded-3xl border border-dashed border-sky-300 bg-sky-50/50 p-6 dark:border-sky-400/40 dark:bg-sky-400/[0.06]"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Need something else?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Tell us what you need designed and we will tell you how we
                    can help.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-300"
                >
                  Contact us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.li>
            </motion.ul>
          </div>
        </section>

        {/* ═════════ PROCESS ═════════ */}
        <section
          aria-labelledby="gd-process-title"
          className="bg-slate-50/70 py-16 dark:bg-white/[0.02] md:py-24"
        >
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="gd-process-title"
              eyebrow="How we work"
              title={
                <>
                  From brief to <GradientText>final files</GradientText>
                </>
              }
              text="A clear process with feedback built in, so the result is what you imagined."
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

        {/* ═════════ PLANS (packagesData theke) ═════════ */}
        <section aria-labelledby="gd-plans-title" className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <SectionHead
              id="gd-plans-title"
              eyebrow="Pricing"
              title={
                <>
                  Monthly design <GradientText>plans</GradientText>
                </>
              }
              text="Clear plans with the number of designs and revisions shown upfront."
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

            <div className="mt-8 text-center">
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
            </div>
          </div>
        </section>

        {/* ═════════ FAQ (native details, crawlable) ═════════ */}
        <section
          aria-labelledby="gd-faq-title"
          className="bg-slate-50/70 py-16 dark:bg-white/[0.02] md:py-24"
        >
          <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
            <SectionHead
              id="gd-faq-title"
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
          aria-labelledby="gd-cta-title"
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
                id="gd-cta-title"
                className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
                style={{ color: "#ffffff", textWrap: "balance" }}
              >
                Ready to give your brand a standout look?
              </h2>
              <p
                className="mx-auto mt-3 max-w-xl text-[15px] leading-7"
                style={{ color: "rgba(255,255,255,0.92)" }}
              >
                Tell us about your business and what you need designed. We will
                get back with a clear plan and a quote.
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
                  Get a free quote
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

export default GraphicsDesignContent;