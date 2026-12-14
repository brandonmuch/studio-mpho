"use client";

import { HeroCarousel } from "@/components/ui/hero-carousel";
import { heroItems } from "@/lib/projects";

export default function HomePage() {
  return (
    <main className="home-page">
      <HeroCarousel items={heroItems} defaultIndex={0} />
    </main>
  );
}
