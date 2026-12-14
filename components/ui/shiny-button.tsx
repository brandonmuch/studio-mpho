"use client";

import Link from "next/link";

interface ShinyButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}

export function ShinyButton({
  label = "Get Started",
  href,
  onClick,
  disabled = false,
  type = "button",
  className = "",
}: ShinyButtonProps) {
  const classes = ("jabez-button " + className).trim();

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={label} onClick={onClick} draggable={false}>
        {label}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

export default ShinyButton;
