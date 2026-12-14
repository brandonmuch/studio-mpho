"use client";

import SlatShutterHero from "@/components/ui/slat-shutter-hero";

export default function Hero() {
  return (
    <SlatShutterHero
      coverSrc="https://images.unsplash.com/photo-1776362355123-ca966d36e29c?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000"
      coverTitle={["Spaces that feel", "like they belong to you."]}
      revealTitle={["Interiors shaped", "around the way you live."]}
      caption="Illustrative concept imagery. Studio Mpho creates thoughtful interiors in Harare, Zimbabwe."
      ctaLabel="Discuss your space"
      ctaHref="/contact"
      slats={10}
      length={1.2}
    />
  );
}
