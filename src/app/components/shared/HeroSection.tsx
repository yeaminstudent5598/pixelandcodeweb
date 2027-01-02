"use client";

import React, { useEffect, type CSSProperties } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Users, Boxes, Briefcase, CheckCircle2 } from "lucide-react";

// --------------------------------------------------
// Images
// --------------------------------------------------
const IMG_TOP = "/hero/SaaS.png";
const IMG_LEFT = "/hero/Shopping.png";
const IMG_BOTTOM = "/hero/Mockup_Workspace.png";

// --------------------------------------------------
// Brand blue (light blue gradient — no dark blue)
// --------------------------------------------------
const BLUE_GRADIENT = "linear-gradient(180deg, #38bdf8 0%, #3b82f6 100%)";
const BLUE_GRADIENT_H = "linear-gradient(90deg, #0ea5e9 0%, #3b82f6 100%)";
const GLASS_SHEEN =
  "linear-gradient(135deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.06) 45%, rgba(255,255,255,0) 70%)";

// --------------------------------------------------
// Animation
// --------------------------------------------------
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const tile = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
};

// --------------------------------------------------
// GLASS BACKGROUND
//
// Tune korar jonno:
//   GLASS array  -> prottek kach-er shape er jaygay (wrap), depth (mouse e koto sore),
//                   dur (float speed, second), delay, r0/r1 (ghurano)
//   BLOBS        -> pichoner halka rong (alpha bariye/komiye dekho)
//   .hg-sheen    -> CSS e 14s = alo-r rekha koto dhire jay
// --------------------------------------------------
type GlassKind = "orb" | "pane" | "lens" | "pill";

const GLASS: {
  kind: GlassKind;
  wrap: string;
  depth: number;
  dur: number;
  delay: number;
  r0: number;
  r1: number;
}[] = [
  {
    kind: "orb",
    wrap: "hidden lg:block left-[41%] top-[7%] h-[150px] w-[150px] xl:h-[190px] xl:w-[190px]",
    depth: 70,
    dur: 9,
    delay: 0,
    r0: 0,
    r1: 0,
  },
  {
    kind: "pane",
    wrap: "left-[2%] top-[74%] h-[76px] w-[76px] lg:top-[70%] lg:h-[120px] lg:w-[120px]",
    depth: -50,
    dur: 11,
    delay: 1.5,
    r0: 14,
    r1: 22,
  },
  {
    kind: "lens",
    wrap: "right-[1%] top-[9%] h-[84px] w-[84px] lg:h-[130px] lg:w-[130px]",
    depth: 90,
    dur: 10,
    delay: 0.8,
    r0: 0,
    r1: 0,
  },
  {
    kind: "orb",
    wrap: "hidden md:block left-[44%] bottom-[7%] h-[58px] w-[58px] lg:h-[76px] lg:w-[76px]",
    depth: -80,
    dur: 8,
    delay: 2.2,
    r0: 0,
    r1: 0,
  },
  {
    kind: "pill",
    wrap: "hidden md:block right-[3%] bottom-[5%] h-[54px] w-[190px] lg:h-[64px] lg:w-[230px]",
    depth: 60,
    dur: 12,
    delay: 3,
    r0: -12,
    r1: -7,
  },
];

const BLOBS = [
  {
    cls: "hg-blob-a -left-[12%] -top-[8%] h-[620px] w-[620px]",
    bg: "radial-gradient(circle, rgba(56,189,248,0.26) 0%, rgba(56,189,248,0) 68%)",
  },
  {
    cls: "hg-blob-b -right-[10%] -top-[10%] h-[520px] w-[520px]",
    bg: "radial-gradient(circle, rgba(34,211,238,0.20) 0%, rgba(34,211,238,0) 68%)",
  },
  {
    cls: "hg-blob-c -bottom-[14%] -right-[8%] h-[640px] w-[640px]",
    bg: "radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(59,130,246,0) 68%)",
  },
  {
    cls: "hg-blob-d -bottom-[10%] -left-[10%] h-[460px] w-[460px]",
    bg: "radial-gradient(circle, rgba(125,211,252,0.24) 0%, rgba(125,211,252,0) 68%)",
  },
];

const GLASS_CSS = `
  @keyframes hgFloat {
    0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--r0, 0deg)); }
    50%      { transform: translate3d(0, -14px, 0) rotate(var(--r1, 0deg)); }
  }
  @keyframes hgDriftA {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(50px, 36px, 0) scale(1.08); }
  }
  @keyframes hgDriftB {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(-46px, 30px, 0) scale(1.06); }
  }
  @keyframes hgDriftC {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(-40px, -34px, 0) scale(1.08); }
  }
  @keyframes hgDriftD {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(44px, -28px, 0) scale(1.06); }
  }
  @keyframes hgSheen {
    0%        { transform: translateX(-130%) skewX(-18deg); }
    55%, 100% { transform: translateX(400%) skewX(-18deg); }
  }

  .hg-blob-a { animation: hgDriftA 24s ease-in-out infinite; }
  .hg-blob-b { animation: hgDriftB 28s ease-in-out infinite; }
  .hg-blob-c { animation: hgDriftC 26s ease-in-out infinite; }
  .hg-blob-d { animation: hgDriftD 30s ease-in-out infinite; }

  .hg-sheen {
    animation: hgSheen 14s ease-in-out infinite;
    background: linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%);
    opacity: 0.55;
  }

  .hg-glass {
    animation: hgFloat 10s ease-in-out infinite;
    -webkit-backdrop-filter: blur(14px) saturate(150%);
    backdrop-filter: blur(14px) saturate(150%);
    will-change: transform;
  }

  /* glossy sphere */
  .hg-orb {
    border-radius: 9999px;
    background: radial-gradient(circle at 30% 24%,
      rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.40) 20%,
      rgba(186,230,253,0.28) 55%, rgba(56,189,248,0.22) 100%);
    border: 1px solid rgba(255,255,255,0.85);
    box-shadow:
      inset -10px -14px 30px rgba(59,130,246,0.18),
      inset 8px 10px 22px rgba(255,255,255,0.70),
      0 26px 50px rgba(59,130,246,0.22);
  }

  /* frosted pane */
  .hg-pane {
    border-radius: 28%;
    background: linear-gradient(145deg, rgba(255,255,255,0.70), rgba(255,255,255,0.18));
    border: 1px solid rgba(255,255,255,0.85);
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,0.90),
      0 22px 44px rgba(59,130,246,0.18);
  }

  /* thick glass ring / lens */
  .hg-lens {
    border-radius: 9999px;
    background: radial-gradient(circle at 50% 50%,
      rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.28) 100%);
    border: 8px solid rgba(255,255,255,0.55);
    box-shadow:
      inset 0 0 0 1px rgba(255,255,255,0.80),
      inset 0 0 30px rgba(56,189,248,0.22),
      0 20px 44px rgba(59,130,246,0.18);
  }

  /* glass pill */
  .hg-pill {
    border-radius: 9999px;
    background: linear-gradient(120deg, rgba(255,255,255,0.75), rgba(255,255,255,0.16));
    border: 1px solid rgba(255,255,255,0.85);
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,0.90),
      0 18px 40px rgba(59,130,246,0.16);
  }

  /* ---------- dark mode ---------- */
  .dark .hg-sheen {
    background: linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%);
    opacity: 1;
  }
  .dark .hg-orb {
    background: radial-gradient(circle at 30% 24%,
      rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.14) 22%,
      rgba(56,189,248,0.14) 60%, rgba(56,189,248,0.10) 100%);
    border-color: rgba(255,255,255,0.28);
    box-shadow:
      inset -10px -14px 30px rgba(14,165,233,0.22),
      inset 8px 10px 22px rgba(255,255,255,0.14),
      0 26px 50px rgba(0,0,0,0.45);
  }
  .dark .hg-pane,
  .dark .hg-pill {
    background: linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04));
    border-color: rgba(255,255,255,0.20);
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,0.25),
      0 22px 44px rgba(0,0,0,0.40);
  }
  .dark .hg-lens {
    background: radial-gradient(circle at 50% 50%,
      rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.10) 100%);
    border-color: rgba(255,255,255,0.18);
    box-shadow:
      inset 0 0 0 1px rgba(255,255,255,0.22),
      inset 0 0 30px rgba(56,189,248,0.20),
      0 20px 44px rgba(0,0,0,0.40);
  }

  @media (prefers-reduced-motion: reduce) {
    .hg-glass, .hg-sheen,
    .hg-blob-a, .hg-blob-b, .hg-blob-c, .hg-blob-d { animation: none; }
  }
`;

function GlassObject({
  kind,
  wrap,
  depth,
  dur,
  delay,
  r0,
  r1,
  sx,
  sy,
}: (typeof GLASS)[number] & { sx: MotionValue<number>; sy: MotionValue<number> }) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);

  return (
    <motion.div style={{ x, y }} className={`absolute ${wrap}`}>
      <div
        className={`hg-glass hg-${kind} h-full w-full`}
        style={
          {
            "--r0": `${r0}deg`,
            "--r1": `${r1}deg`,
            animationDuration: `${dur}s`,
            animationDelay: `-${delay}s`,
          } as CSSProperties
        }
      />
    </motion.div>
  );
}

function GlassBackground() {
  const reduce = !!useReducedMotion();

  // mouse parallax (-0.5 .. 0.5)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* soft aurora */}
      {BLOBS.map((b) => (
        <div
          key={b.cls}
          className={`absolute rounded-full ${b.cls}`}
          style={{ background: b.bg }}
        />
      ))}

      {/* light sheen (kach-er upor alo) */}
      <div className="hg-sheen absolute inset-y-0 left-0 w-[32%]" />

      {/* glass shapes */}
      {GLASS.map((g, i) => (
        <GlassObject key={i} {...g} sx={sx} sy={sy} />
      ))}

      {/* niche fade, next section er sathe mishe jay */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-[#050b16]" />
    </div>
  );
}

// --------------------------------------------------
// Glass Stat Card
// --------------------------------------------------
function StatCard({
  num,
  label,
  Icon,
  className = "",
}: {
  num: string;
  label: string;
  Icon: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
    color?: string;
  }>;
  className?: string;
}) {
  return (
    <motion.div
      variants={tile}
      className={`absolute overflow-hidden rounded-lg backdrop-blur-xl ${className}`}
      style={{
        background: BLUE_GRADIENT,
        border: "1px solid rgba(255,255,255,0.55)",
        boxShadow:
          "0 18px 40px rgba(59,130,246,0.30), inset 0 1px 0 rgba(255,255,255,0.55)",
      }}
    >
      {/* glass sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: GLASS_SHEEN }}
      />

      {/* faded outline icon */}
      <Icon
        strokeWidth={1}
        color="rgba(255,255,255,0.35)"
        className="pointer-events-none absolute -bottom-2 -right-2 h-16 w-16 sm:h-20 sm:w-20"
      />

      <div className="relative flex h-full flex-col justify-center px-3 sm:px-6">
        <span
          className="text-[26px] font-medium leading-none tracking-tight sm:text-4xl xl:text-[46px]"
          style={{ color: "#ffffff" }}
        >
          {num}
        </span>
        <span
          className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.08em] sm:mt-2 sm:text-xs xl:text-[15px]"
          style={{ color: "rgba(255,255,255,0.95)" }}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}

// --------------------------------------------------
// Photo Tile
// --------------------------------------------------
function PhotoTile({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <motion.div
      variants={tile}
      className={`
        absolute overflow-hidden rounded-lg
        border border-[rgba(148,163,184,0.35)] dark:border-[rgba(255,255,255,0.14)]
        shadow-[0_18px_40px_rgba(15,23,42,0.14)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]
        ${className}
      `}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="h-full w-full select-none object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 50%)",
        }}
      />
    </motion.div>
  );
}

// --------------------------------------------------
// HERO
// --------------------------------------------------
export function HeroSection() {
  const stats = [
    { num: "50+", label: "Projects", Icon: Boxes },
    { num: "10+", label: "Clients", Icon: Users },
    { num: "100%", label: "Satisfaction", Icon: CheckCircle2 },
    { num: "2.5+", label: "Experience", Icon: Briefcase },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-white pt-28 pb-16 dark:bg-[#050b16] lg:pt-32 lg:pb-20">
      <style>{GLASS_CSS}</style>

      {/* ---------------- Background (Glass) ---------------- */}
      <GlassBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-12">
        {/* ================= LEFT ================= */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-20 max-w-[640px]"
        >
          {/* Glass badge */}
          <motion.div variants={item}>
            <span
              className="
                inline-flex items-center rounded-full px-5 py-2.5
                text-[13px] font-bold uppercase tracking-[0.14em] backdrop-blur-md sm:text-sm
                border border-[rgba(56,189,248,0.45)] bg-[rgba(255,255,255,0.75)] text-sky-700
                shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_18px_rgba(56,189,248,0.15)]
                dark:border-[rgba(56,189,248,0.35)] dark:bg-[rgba(56,189,248,0.12)] dark:text-sky-200
                dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]
              "
            >
              Digitize Your Imagination
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={item}
            className="mt-6 text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-slate-900 dark:text-white sm:text-5xl lg:text-[52px] xl:text-[58px]"
          >
            Innovative Software Development Company in Bangladesh
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="mt-6 max-w-[560px] text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-[17px] sm:leading-8"
          >
            We build modern, purposeful digital experiences through web
            development, branding, and digital marketing — helping businesses
            build a stronger presence online.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            {/* Primary — light blue gradient */}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
              style={{
                background: BLUE_GRADIENT_H,
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.6)",
                boxShadow:
                  "0 10px 28px rgba(59,130,246,0.38), inset 0 1px 0 rgba(255,255,255,0.45)",
              }}
            >
              Start a Project
            </Link>

            {/* Secondary — blue outline glass */}
            <Link
              href="/contact"
              className="
                group inline-flex items-center justify-center rounded-full px-7 py-3.5
                text-sm font-bold uppercase tracking-wide backdrop-blur-md
                transition-all duration-300 hover:-translate-y-0.5
                border border-[#3b9cf0] bg-[rgba(255,255,255,0.75)] text-[#1d6fd8] hover:bg-sky-50
                dark:border-[rgba(125,211,252,0.55)] dark:bg-[rgba(56,189,248,0.10)] dark:text-sky-300 dark:hover:bg-[rgba(56,189,248,0.20)]
              "
            >
              Free Consultation
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* ================= RIGHT (Bento Mosaic) ================= */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative mx-auto w-full max-w-[680px] lg:mx-0 lg:ml-auto"
          style={{ aspectRatio: "656 / 553" }}
        >
          {/* 1. Stat — top left */}
          <StatCard
            num={stats[0].num}
            label={stats[0].label}
            Icon={stats[0].Icon}
            className="rounded-tl-[3rem] sm:rounded-tl-[4rem] left-0 top-[8.7%] h-[28.9%] w-[32.3%]"
          />

          {/* 2. Photo — top right (big) */}
          <PhotoTile
            src={IMG_TOP}
            alt="Pixel & Code work showcase"
            className="rounded-tr-[3rem] sm:rounded-tr-[4.5rem] left-[34.8%] top-0 h-[32.5%] w-[47.6%]"
          />

          {/* 3. Photo — left tall */}
          <PhotoTile
            src={IMG_LEFT}
            alt="Pixel & Code design work"
            className="rounded-br-[3rem] sm:rounded-br-[4rem] left-0 top-[40.5%] h-[50.6%] w-[32.3%]"
          />

          {/* 4. Stat — middle */}
          <StatCard
            num={stats[1].num}
            label={stats[1].label}
            Icon={stats[1].Icon}
            className="rounded-tl-[3rem] sm:rounded-tl-[4rem] left-[34.1%] top-[35.4%] h-[28.9%] w-[30.5%]"
          />

          {/* 5. Stat — middle right */}
          <StatCard
            num={stats[2].num}
            label={stats[2].label}
            Icon={stats[2].Icon}
            className="rounded-tr-[3rem] sm:rounded-tr-[4rem] left-[67.7%] top-[35.4%] h-[28.9%] w-[32.3%]"
          />

          {/* 6. Photo — bottom middle */}
          <PhotoTile
            src={IMG_BOTTOM}
            alt="Pixel & Code social media design"
            className="left-[34.8%] top-[67.4%] h-[32.5%] w-[34.1%]"
          />

          {/* 7. Stat — bottom right */}
          <StatCard
            num={stats[3].num}
            label={stats[3].label}
            Icon={stats[3].Icon}
            className="rounded-tl-[3rem] sm:rounded-tl-[4rem] left-[71.3%] top-[67.3%] h-[28.9%] w-[28.7%]"
          />
        </motion.div>
      </div>
    </section>
  );
}