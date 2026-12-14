"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface DepthCardLayer {
  image: string;
  depth: number;
}

interface DepthCardProps {
  image?: string;
  title?: string;
  description?: string;
  width?: number | string;
  height?: number | string;
  maxRotation?: number;
  maxTranslation?: number;
  borderRadius?: string;
  className?: string;
  contentClassName?: string;
  onClick?: () => void;
  href?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  imageAlt?: string;
  disableOnMobile?: boolean;
  ariaLabel?: string;
  layers?: DepthCardLayer[];
  staggerDelay?: number;
  revealAnimation?: "slide" | "fade" | "scale" | "none";
  respectReducedMotion?: boolean;
  spotlight?: boolean;
  spotlightColor?: string;
}

export function DepthCard({
  image,
  title = "",
  description,
  width = "100%",
  height = "100%",
  maxRotation = 3.5,
  maxTranslation = 4,
  borderRadius = "18px",
  className = "",
  contentClassName = "",
  onClick,
  href,
  target = "_self",
  imageAlt = "",
  disableOnMobile = true,
  ariaLabel,
  layers,
  respectReducedMotion = true,
}: DepthCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const reduce = respectReducedMotion && prefersReducedMotion;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-maxRotation, maxRotation]),
    { stiffness: 150, damping: 24, mass: 0.7 }
  );
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [maxRotation, -maxRotation]),
    { stiffness: 150, damping: 24, mass: 0.7 }
  );
  const moveX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-maxTranslation, maxTranslation]),
    { stiffness: 150, damping: 24, mass: 0.7 }
  );
  const moveY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [-maxTranslation, maxTranslation]),
    { stiffness: 150, damping: 24, mass: 0.7 }
  );

  const cardImage = image ?? layers?.[0]?.image;
  const cardStyle = {
    width,
    height,
    borderRadius,
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || (disableOnMobile && event.pointerType !== "mouse")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const content = (
    <motion.div
      ref={frameRef}
      className="depth-card__frame"
      style={{
        ...cardStyle,
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        x: reduce ? 0 : moveX,
        y: reduce ? 0 : moveY,
        transformPerspective: 1100,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {cardImage ? (
        <Image
          src={cardImage}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 60vw"
          className="depth-card__image"
        />
      ) : null}
      <span className="depth-card__scrim" aria-hidden="true" />
      <div className={("depth-card__content " + contentClassName).trim()}>
        {title ? <h2>{title}</h2> : null}
        {description ? <p>{description}</p> : null}
        {href ? <span className="depth-card__link-label">View project</span> : null}
      </div>
    </motion.div>
  );

  const style = { width, height };
  const wrapperClass = ("depth-card " + className).trim();

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        className={wrapperClass}
        style={style}
        aria-label={ariaLabel ?? (title ? title + " project" : "Open project")}
        onClick={onClick}
        draggable={false}
      >
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        className={wrapperClass}
        style={style}
        aria-label={ariaLabel ?? title}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={wrapperClass} style={style} aria-label={ariaLabel ?? title}>
      {content}
    </div>
  );
}

export default DepthCard;
