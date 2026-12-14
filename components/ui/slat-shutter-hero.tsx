"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
  cubicBezier,
  AnimatePresence,
  type MotionValue,
} from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ease = cubicBezier(0.42, 0, 0, 1);

export interface SlatShutterHeroProps {
  /** Image shown first, cut into vertical slats */
  coverSrc: string;
  /** Two-line headline shown over the cover image */
  coverTitle: [string, string];
  /** Two-line headline shown once the slats have opened */
  revealTitle: [string, string];
  /** Small line above the headline */
  kicker?: string;
  /** Caption shown bottom right once revealed */
  caption?: string;
  /** Optional primary action beneath the headline */
  ctaLabel?: string;
  ctaHref?: string;
  /** Number of slats (4 to 12 works best) */
  slats?: number;
  /** Scroll length of the section, in viewport heights */
  length?: number;
  className?: string;
}

function Slat({
  index,
  count,
  progress,
  src,
}: {
  index: number;
  count: number;
  progress: MotionValue<number>;
  src: string;
}) {
  // Open from the centre outwards.
  const mid = (count - 1) / 2;
  const order = Math.abs(index - mid) / Math.max(mid, 1);
  const start = 0.06 + order * 0.18;
  const end = start + 0.68;
  const dir = index % 2 === 0 ? -1 : 1;
  const y = useTransform(progress, [start, end], ["0%", `${dir * 104}%`], { ease });
  const scaleX = useTransform(progress, [start, end], [1, 0.82], { ease });

  return (
    <motion.div
      aria-hidden="true"
      className="relative h-full overflow-hidden will-change-transform"
      style={{ y, scaleX, width: `${100 / count}%` }}
    >
      <div
        className="absolute -top-[6%] h-[112%] bg-cover bg-center"
        style={{
          backgroundImage: `url(${src})`,
          width: `${count * 100}%`,
          left: `${-index * 100}%`,
        }}
      />
    </motion.div>
  );
}

function Headline({
  lines,
  tone,
}: {
  lines: [string, string];
  tone: "cover" | "reveal";
}) {
  return (
    <motion.h1
      key={tone}
      className="max-w-[1100px] text-[clamp(44px,6.4vw,96px)] font-normal leading-[1.02] tracking-[-0.045em] text-white"
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em] md:whitespace-nowrap">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              show: {
                y: "0%",
                transition: {
                  duration: 0.9,
                  ease: [0.42, 0, 0, 1],
                  delay: 0.08 * index,
                },
              },
              exit: {
                y: "-110%",
                transition: {
                  duration: 0.45,
                  ease: [0.42, 0, 1, 1],
                  delay: 0.05 * index,
                },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

export function SlatShutterHero({
  coverSrc,
  coverTitle,
  revealTitle,
  kicker,
  caption,
  ctaLabel,
  ctaHref,
  slats = 8,
  length = 3,
  className,
}: SlatShutterHeroProps) {
  const ref = React.useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });
  const [revealed, setRevealed] = React.useState(false);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setRevealed(value > 0.55);
  });

  const shade = useTransform(progress, [0, 0.5], [0.12, 0.04]);
  const captionOpacity = useTransform(progress, [0.7, 0.85], [0, 1]);

  if (reduce) {
    return (
      <section className={cn("tw-shutter-hero relative h-svh w-full overflow-hidden bg-[#171611]", className)}
        style={{ backgroundImage: `url(${coverSrc})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-6 p-6 md:p-12">
          {kicker && <p className="text-sm text-white/80">{kicker}</p>}
          <h1 className="max-w-[1100px] text-[clamp(44px,6.4vw,96px)] font-normal leading-[1.02] tracking-[-0.045em] text-white">
            <span className="block">{revealTitle[0]}</span>
            <span className="block">{revealTitle[1]}</span>
          </h1>
          {ctaLabel && ctaHref && (
            <Link href={ctaHref} className="tw-shutter-hero__cta">
              {ctaLabel}
            </Link>
          )}
          {caption && <p className="max-w-[42ch] text-sm leading-relaxed text-white/80">{caption}</p>}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className={cn("tw-shutter-hero relative w-full bg-[#171611]", className)}
      style={{ height: `${length * 100}svh` }}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-[#11100e]">
        {/* The slats reveal a quiet charcoal backdrop rather than a second photograph. */}
        <div className="absolute inset-0 flex">
          {Array.from({ length: slats }).map((_, index) => (
            <Slat
              key={index}
              index={index}
              count={slats}
              progress={progress}
              src={coverSrc}
            />
          ))}
        </div>

        <motion.div
          className="pointer-events-none absolute inset-0 bg-black"
          style={{ opacity: shade }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/38 via-black/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-end gap-5 p-6 md:flex-row md:items-end md:justify-between md:gap-8 md:px-12 md:pb-12">
          <div className="min-w-0">
            {kicker && <p className="mb-4 text-sm text-white/80">{kicker}</p>}
            <AnimatePresence mode="wait" initial={false}>
              {revealed ? (
                <Headline key="reveal" lines={revealTitle} tone="reveal" />
              ) : (
                <Headline key="cover" lines={coverTitle} tone="cover" />
              )}
            </AnimatePresence>
            {ctaLabel && ctaHref && (
              <Link href={ctaHref} className="tw-shutter-hero__cta">
                {ctaLabel}
              </Link>
            )}
          </div>

          {caption && (
            <motion.p
              className="max-w-[42ch] text-left text-xs leading-relaxed text-white/85 md:max-w-[30ch] md:text-right md:text-sm"
              style={{ opacity: captionOpacity }}
            >
              {caption}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}

export default SlatShutterHero;
