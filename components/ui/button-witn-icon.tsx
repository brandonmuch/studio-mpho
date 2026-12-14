"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ButtonWithIconProps {
  label?: string;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export function ButtonWithIcon({
  label = "Let's Collaborate",
  href,
  onClick,
  disabled = false,
  type = "button",
  className,
}: ButtonWithIconProps) {
  const buttonClassName = cn(
    "button-with-icon group relative inline-flex h-12 w-fit items-center justify-center overflow-hidden rounded-full border-0 ps-6 pe-14 bg-[#4D2108] text-sm font-medium text-white transition-all duration-500 hover:ps-14 hover:pe-6 hover:bg-[#381806] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
    className,
  );

  const content = (
    <>
      <span className="button-with-icon__label relative z-10 whitespace-nowrap transition-all duration-500">
        {label}
      </span>
      <span
        className="button-with-icon__icon absolute right-1 z-20 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45"
        aria-hidden="true"
      >
        <ArrowUpRight size={16} strokeWidth={2} color="#000000" />
      </span>
    </>
  );

  if (href) {
    return (
      <Button asChild className={buttonClassName}>
        <Link href={href} aria-label={label}>
          {content}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      type={type}
      className={buttonClassName}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      {content}
    </Button>
  );
}

export default ButtonWithIcon;
