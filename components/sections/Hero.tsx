"use client";

import SlatShutterHero from "@/components/ui/slat-shutter-hero";

export default function Hero() {
  return (
    <SlatShutterHero
      coverSrc="/stitch/home-hero.jpg"
      coverTitle={["Spaces with presence.", "Details that stay with you."]}
      revealTitle={["Interiors shaped", "around the way you live."]}
      caption="Residential and commercial interior design in Harare, Zimbabwe."
      ctaLabel="Start a conversation"
      ctaHref="/contact"
      slats={10}
      length={1.2}
    />
  );
}
