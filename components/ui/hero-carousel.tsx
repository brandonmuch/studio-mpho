"use client"

// Editorial portrait filmstrip, measured from the stage dimensions.
import * as React from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

export interface HeroCarouselItem {
  id?: string | number;
  title: string;
  image: string;
  credit?: string;
  meta?: string[];
  accent?: string;
  description?: string;
  href?: string;
}
export interface HeroCarouselProps {
  items: HeroCarouselItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  autoplay?: boolean;
  autoplayDelay?: number;
  className?: string;
}

const CARD_H = 0.264;
const CARD_AR = 0.75;
const GAP = 0.038;
const STRIP_TOP = 0.5;
const TITLE = 0.067;
const LABEL = 0.0103;
const PAD = 0.017;
const RAIL = 0.2;
const WHEEL_THRESHOLD = 60;
const WHEEL_COOLDOWN = 420;
const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function HeroCarousel({
  items, index: controlled, defaultIndex = 0, onIndexChange,
  autoplay = false, autoplayDelay = 4000, className,
}: HeroCarouselProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const [box, setBox] = React.useState({ w: 0, h: 0 });
  const [uncontrolled, setUncontrolled] = React.useState(defaultIndex);
  const [dragging, setDragging] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const reduced = useReducedMotion();
  const last = Math.max(0, items.length - 1);
  const activeIndex = clamp(controlled ?? uncontrolled, 0, last);

  const go = React.useCallback((next: number) => {
    const nextIndex = clamp(next, 0, last);
    if (controlled === undefined) setUncontrolled(nextIndex);
    if (nextIndex !== activeIndex) onIndexChange?.(nextIndex);
  }, [controlled, activeIndex, last, onIndexChange]);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const read = () => setBox({ w: stage.clientWidth, h: stage.clientHeight });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const stripTop = box.w > 0 && box.w < 768 ? 0.58 : STRIP_TOP;
  const fullH = clamp(box.h * CARD_H, 96, 360);
  const halfH = fullH / 2;
  const cardW = fullH * CARD_AR;
  const gap = Math.max(4, Math.round(cardW * GAP));
  const step = cardW + gap;
  const pad = Math.max(16, Math.round(box.w * PAD));
  const label = Math.max(9, Math.round(box.h * LABEL));
  const xFor = React.useCallback((i: number) => box.w / 2 - (i * step + cardW / 2), [box.w, step, cardW]);
  const x = useMotionValue(0);
  const target = xFor(activeIndex);
  const swing = reduced ? { duration: 0 } : { duration: 0.7, ease: "easeOut" as const };
  const spring = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 34, mass: 0.9 };

  React.useEffect(() => {
    if (dragging) return;
    const run = animate(x, target, spring);
    return () => run.stop();
    // reduced is the only variable used to derive the literal spring.
  }, [target, dragging, reduced, x]); // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let accumulated = 0;
    let cooldownUntil = 0;
    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const stuck = (delta > 0 && activeIndex === last) || (delta < 0 && activeIndex === 0);
      if (stuck) { accumulated = 0; return; }
      event.preventDefault();
      const now = event.timeStamp;
      if (now < cooldownUntil) return;
      accumulated += delta;
      if (Math.abs(accumulated) < WHEEL_THRESHOLD) return;
      go(activeIndex + Math.sign(accumulated));
      accumulated = 0;
      cooldownUntil = now + WHEEL_COOLDOWN;
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [go, activeIndex, last]);

  React.useEffect(() => {
    if (!autoplay || paused || dragging || items.length < 2) return;
    const timeout = window.setTimeout(() => go(activeIndex === last ? 0 : activeIndex + 1), autoplayDelay);
    return () => window.clearTimeout(timeout);
  }, [autoplay, autoplayDelay, dragging, go, activeIndex, items.length, last, paused]);

  const active = items[activeIndex];
  if (!active) return null;
  const lines = active.title.split("\n");
  const accent = active.accent ?? "#8a8a8a";

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured interior projects"
      onKeyDown={(event) => {
        const keys: Record<string, number> = { ArrowLeft: activeIndex - 1, ArrowRight: activeIndex + 1, Home: 0, End: last };
        if (!(event.key in keys)) return;
        event.preventDefault();
        go(keys[event.key]!);
      }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn("relative h-[100svh] min-h-[40rem] w-full overflow-hidden bg-black text-white select-none", "outline-none focus-visible:ring-1 focus-visible:ring-white/40 focus-visible:ring-inset", className)}
    >
      <AnimatePresence initial={false}>
        <motion.div key={activeIndex} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={swing}>
          <motion.img src={active.image} alt="" aria-hidden draggable={false} className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: reduced ? 1.28 : 1.42 }} animate={{ scale: 1.28 }}
            transition={reduced ? { duration: 0 } : { duration: 6, ease: "linear" }} />
          <div className="absolute inset-0" style={{ backgroundColor: accent, mixBlendMode: "color" }} />
          <div className="absolute inset-0 opacity-55" style={{ backgroundColor: accent, mixBlendMode: "multiply" }} />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/45" />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay" style={{ backgroundImage: GRAIN, backgroundSize: "180px 180px" }} />

      <div className="absolute inset-x-0 top-0 flex flex-col justify-end" style={{ height: (stripTop * 100) + "%", paddingLeft: pad, paddingRight: pad, paddingBottom: Math.round(box.h * 0.028) }}>
        <div className="flex w-full flex-wrap items-end gap-x-[6vw] gap-y-2">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.h1 key={activeIndex} className="filmstrip-hero-title font-semibold leading-[0.98] tracking-[-0.045em]"
              style={{ fontSize: Math.max(24, Math.round(box.h * TITLE)) }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.18 } }}>
              {lines.map((line, i) => <span key={i} className="filmstrip-title-line block">
                <motion.span className="filmstrip-title-line-inner block" initial={{ y: "110%" }} animate={{ y: 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.62, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
              </span>)}
            </motion.h1>
          </AnimatePresence>
        </div>

        <div className="filmstrip-project-detail">
          {active.description ? <p>{active.description}</p> : null}
          {active.href ? <ButtonWithIcon href={active.href} label="Explore project" /> : null}
        </div>
      </div>

      <div className="absolute inset-x-0" style={{ top: (stripTop * 100) + "%", height: fullH }}>
        <motion.div className="flex items-start" style={{ gap, x, cursor: dragging ? "grabbing" : "grab" }}
          drag="x" dragMomentum={false} dragElastic={0.08}
          dragConstraints={{ left: xFor(last), right: xFor(0) }}
          onDragStart={() => setDragging(true)}
          onDragEnd={(_, info) => {
            setDragging(false);
            const thrown = x.get() + info.velocity.x * 0.12;
            go(Math.round((box.w / 2 - thrown - cardW / 2) / step));
          }}>
          {items.map((item, i) => <motion.button key={item.id ?? i} type="button"
            aria-label={item.title.replace(/\n/g, " ")} aria-current={i === activeIndex}
            onClick={() => go(i)} className="relative shrink-0 overflow-hidden rounded-none bg-white/5"
            style={{ width: cardW }} animate={{ height: i === activeIndex ? fullH : halfH }} transition={spring}>
            <img src={item.image} alt="" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: "50% 26%" }} />
            <motion.span aria-hidden className="absolute inset-0 bg-black" animate={{ opacity: i === activeIndex ? 0 : 0.12 }} transition={spring} />
          </motion.button>)}
        </motion.div>
      </div>

      <div className="absolute" style={{ left: pad, bottom: Math.max(14, box.h * 0.022), width: box.w * RAIL }}>
        <div className="flex justify-between font-mono tabular-nums opacity-80" style={{ fontSize: label }}>
          <span>{String(activeIndex + 1).padStart(2, "0")}</span><span>{String(items.length).padStart(2, "0")}</span>
        </div>
        <div className="relative mt-2 h-px w-full bg-white/25">
          <motion.div className="absolute inset-y-0 bg-white" style={{ width: (100 / items.length) + "%" }}
            animate={{ left: ((activeIndex / items.length) * 100) + "%" }} transition={spring} />
        </div>
      </div>
    </div>
  );
}
