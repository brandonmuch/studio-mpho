import type { Metadata } from "next";
import Image from "next/image";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

export const metadata: Metadata = {
  title: "About",
  description: "The design approach behind Studio Mpho."
};

export default function AboutPage() {
  return (
    <main className="inner-page studio-page">
      <section className="inner-page-heading section-shell">
        <h1>Spaces designed around the way people live.</h1>
        <div className="inner-page-intro">
          <p>Jabez brings together spatial thinking, material direction and careful detailing to shape interiors with clarity and character.</p>
        </div>
      </section>
      <section className="studio-story section-shell">
        <div className="studio-story-image">
          <Image src="/stitch/the_creative_workspace.jpg" alt="A considered interior workspace concept" fill priority sizes="(max-width: 760px) 100vw, 57vw" />
        </div>
        <div className="studio-story-copy">
          <h2>Quiet confidence. Tactile materials. Intentional design.</h2>
          <p>An interior is experienced through more than what is immediately visible. It is the light at a certain time of day, the texture beneath a hand and the ease of moving through a space.</p>
          <p>The Jabez approach is grounded in understanding how a space needs to function, then developing a clear design direction through proportion, natural materials and considered contrasts.</p>
          <p>Timber, stone, metal and textiles are brought together with care. The goal is to create spaces that feel layered without feeling crowded, and distinctive without losing their sense of ease.</p>
        </div>
      </section>
      <section className="studio-principles">
        <div className="section-shell studio-principles-grid">
          <h2>Make every element earn its place.</h2>
          <div className="studio-principle-list">
            <article><div><h3>Material first</h3><p>Let the grain, texture and natural variation of a material contribute to the character of the room.</p></div></article>
            <article><div><h3>Balance and proportion</h3><p>Give each element the space it needs, and let the relationship between forms create visual rhythm.</p></div></article>
            <article><div><h3>Details that resolve</h3><p>Pay attention to transitions, junctions and finishes so the overall space feels considered.</p></div></article>
          </div>
        </div>
      </section>
      <section className="inner-page-cta section-shell">
        <h2>Explore the work.</h2>
        <ButtonWithIcon href="/projects" label="View projects" />
      </section>
    </main>
  );
}
