"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface GlowButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
}

export function GlowButton({
  children,
  href,
  onClick,
  disabled = false,
  type = "button",
  className,
  ariaLabel,
}: GlowButtonProps) {
  const classes = cn("mpho-glow-button", className);

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        draggable={false}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export default GlowButton;
