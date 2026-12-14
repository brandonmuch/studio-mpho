"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface AnimatedListItem {
  id: string;
  title: string;
  description?: string;
  time?: string;
  image?: string;
  imageAlt?: string;
}

interface AnimatedListProps {
  items: AnimatedListItem[];
  interval?: number;
  duration?: number;
  initialCount?: number;
  maxItems?: number;
  height?: number | string;
  gap?: number;
  radius?: number;
  padding?: number;
  accentColor?: string;
  cardColor?: string;
  theme?: "auto" | "light" | "dark";
  intro?: boolean;
  paused?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}

export function AnimatedList({
  items,
  interval = 0,
  duration = 0.28,
  initialCount = 4,
  maxItems = 8,
  height = "auto",
  gap = 12,
  radius = 18,
  accentColor = "#896b4a",
  cardColor = "#191715",
  theme = "dark",
  intro = true,
  paused = false,
  pauseOnHover = true,
  className = "",
}: AnimatedListProps) {
  const reduceMotion = useReducedMotion();
  const [visibleItems, setVisibleItems] = useState(() => items.slice(0, initialCount));
  const [interactionPaused, setInteractionPaused] = useState(false);
  const nextIndex = useRef(initialCount % Math.max(items.length, 1));

  useEffect(() => {
    setVisibleItems(items.slice(0, initialCount));
    nextIndex.current = initialCount % Math.max(items.length, 1);
  }, [items, initialCount]);

  useEffect(() => {
    if (!interval || items.length <= initialCount || paused || interactionPaused || reduceMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      const incoming = items[nextIndex.current % items.length];
      nextIndex.current = (nextIndex.current + 1) % items.length;

      setVisibleItems((current) => {
        const withoutDuplicate = current.filter((item) => item.id !== incoming.id);
        return [incoming, ...withoutDuplicate].slice(0, maxItems);
      });
    }, interval);

    return () => window.clearInterval(timer);
  }, [interval, items, initialCount, maxItems, paused, interactionPaused, reduceMotion]);

  const areaStyle = {
    "--animated-list-gap": gap + "px",
    "--animated-list-radius": radius + "px",
    "--animated-list-accent": accentColor,
    "--animated-list-card": cardColor,
    height: typeof height === "number" ? height + "px" : height,
  } as CSSProperties;

  return (
    <div
      className={("animated-list " + className).trim()}
      style={areaStyle}
      data-theme={theme}
      aria-live="polite"
      aria-relevant="additions removals"
      onPointerEnter={() => pauseOnHover && setInteractionPaused(true)}
      onPointerLeave={() => setInteractionPaused(false)}
      onFocusCapture={() => pauseOnHover && setInteractionPaused(true)}
      onBlurCapture={() => setInteractionPaused(false)}
    >
      <motion.div layout className="animated-list__items">
        <AnimatePresence initial={intro}>
          {visibleItems.map((item, index) => (
            <motion.article
              layout
              key={item.id}
              className="animated-list__item"
              initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.99 }}
              transition={{
                duration: reduceMotion ? 0 : duration,
                ease: [0.23, 1, 0.32, 1],
                delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.12),
              }}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? ""}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 40vw"
                  className="animated-list__image"
                />
              ) : null}
              <div className="animated-list__scrim" />
              <div className="animated-list__content">
                {item.time ? <span className="animated-list__time">{item.time}</span> : null}
                <h3>{item.title}</h3>
                {item.description ? <p>{item.description}</p> : null}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default AnimatedList;
