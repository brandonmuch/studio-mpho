import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

export const metadata: Metadata = {
  title: "About the Studio",
  description: "Meet the design point of view behind Studio Mpho, a Harare-based interior design studio."
};

export default function AboutPage() {
  return (
    <main id="main-content" className="inner-page studio-page about-page">
      <section className="inner-page-heading section-shell">
        <h1>Spaces should feel as considered as they look.</h1>
        <div className="inner-page-intro">
          <p>Studio Mpho is a Harare-based interior design studio working across residential and commercial spaces. Our focus is on interiors with presence, purpose and a strong sense of material.</p>
        </div>
      </section>

      <section className="about-image-story section-shell">
        <div className="about-image-main">
          <Image src="/stitch/about-material-studio.jpg" alt="Interior design studio scene with material samples, architectural plans and warm natural light" fill priority sizes="(max-width: 760px) 100vw, 58vw" />
        </div>
        <div className="about-image-detail">
          <Image src="/stitch/about-material-detail.jpg" alt="Close-up of stone, timber and tactile textile samples" fill sizes="(max-width: 760px) 100vw, 32vw" />
        </div>
        <p>Material. Proportion. Light. Feeling.</p>
      </section>

      <section className="about-statement section-shell">
        <h2>Beyond a beautiful room, there is a feeling to get right.</h2>
        <div>
          <p>An interior is experienced in the small things: the way light moves across a surface, how a chair sits in a room, the transition from one material to another and the ease of moving through a space.</p>
          <p>We believe thoughtful design brings those elements together. It creates a sense of coherence while allowing a space to reflect the people who use it and the purpose it serves.</p>
        </div>
      </section>

      <section className="about-principles">
        <div className="section-shell">
          <div className="about-principles-heading">
            <h2>A point of view, guided by the details.</h2>
            <p>Our approach is rooted in a few simple ideas.</p>
          </div>
          <div className="about-principle-grid">
            <article><h3>Material with meaning</h3><p>We look beyond appearance to consider texture, character, use and how each finish relates to the whole.</p></article>
            <article><h3>Form and proportion</h3><p>We pay attention to scale, balance and the relationship between furniture, architecture and movement.</p></article>
            <article><h3>Atmosphere by design</h3><p>Lighting, colour and contrast work together to shape how a space feels throughout the day.</p></article>
          </div>
        </div>
      </section>

      <section className="about-closing section-shell">
        <div>
          <h2>Designed for the way you live and work.</h2>
          <p>From private homes to commercial environments, each project begins with a conversation about what matters most.</p>
        </div>
        <ButtonWithIcon href="/contact" label="Talk to the studio" />
      </section>
    </main>
  );
}
