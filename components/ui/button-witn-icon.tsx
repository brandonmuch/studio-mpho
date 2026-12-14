"use client";

import GlowButton from "@/components/ui/glow-button";

interface ButtonWithIconProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

/**
 * Kept under its existing export path so current pages retain their imports.
 * The old arrow medallion is replaced with Studio Mpho's restrained glow button.
 */
export function ButtonWithIcon({
  label = "Let's Collaborate",
  href,
  onClick,
  disabled = false,
  type = "button",
  className,
}: ButtonWithIconProps) {
  return (
    <GlowButton
      href={href}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={["button-with-icon", className].filter(Boolean).join(" ")}
      ariaLabel={label}
    >
      {label}
    </GlowButton>
  );
}

export default ButtonWithIcon;
