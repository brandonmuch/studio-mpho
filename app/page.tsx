import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <main id="main-content" className="home-page">
      <Hero />

      <section className="home-introduction" aria-label="About Studio Mpho">
        <div className="home-introduction-inner section-shell">
        <div className="home-introduction-heading">
          <h2>Luxury is found in the feeling of a space, not simply the things inside it.</h2>
        </div>
        <div className="home-introduction-copy">
          <p>Studio Mpho is a Harare-based interior design studio creating thoughtful residential and commercial spaces. We bring architecture, material, light and furnishings into conversation to shape interiors with a clear point of view.</p>
          <Link href="/about" className="text-link">Discover the studio</Link>
        </div>
        </div>
      </section>

      <section className="home-sectors section-shell" aria-labelledby="home-sectors-title">
        <div className="home-section-heading">
          <h2 id="home-sectors-title">Spaces for living. Spaces for what comes next.</h2>
          <p>Different settings call for different considerations. Every interior begins with how it needs to work and the atmosphere it should create.</p>
        </div>
        <div className="home-sector-grid">
          <Link href="/services#residential" className="home-sector-card">
            <div className="home-sector-image">
              <Image src="/stitch/home-residential.jpg" alt="Residential interior concept with sculptural furniture and warm natural materials" fill sizes="(max-width: 760px) 100vw, 50vw" />
            </div>
            <div className="home-sector-copy">
              <h3>Residential</h3>
              <p>Personal spaces shaped around your rituals, rhythms and way of living.</p>
              <span>Explore residential design</span>
            </div>
          </Link>
          <Link href="/services#commercial" className="home-sector-card">
            <div className="home-sector-image">
              <Image src="/stitch/home-commercial.jpg" alt="Contemporary commercial interior concept with considered lighting and material finishes" fill sizes="(max-width: 760px) 100vw, 50vw" />
            </div>
            <div className="home-sector-copy">
              <h3>Commercial</h3>
              <p>Distinctive environments that express a brand, support people and make an impression.</p>
              <span>Explore commercial design</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="home-material-story">
        <div className="home-material-image">
          <Image src="/stitch/materials-still-life.jpg" alt="A tactile arrangement of stone, timber, metal and fabric samples" fill sizes="(max-width: 760px) 100vw, 54vw" />
        </div>
        <div className="home-material-copy">
          <div>
            <h2>A considered mix of material, light and form.</h2>
            <p>Stone with a natural edge. Timber with visible grain. Textiles that invite touch. Light that brings a surface to life. The details are what give an interior its depth and individuality.</p>
            <Link href="/services" className="text-link">Explore our services</Link>
          </div>
        </div>
      </section>

      <section className="home-process section-shell">
        <div className="home-section-heading">
          <h2>Thoughtful from the first conversation.</h2>
          <p>A good result is built on a clear understanding of the people, purpose and possibilities behind each space.</p>
        </div>
        <div className="home-approach-grid">
          <article><h3>Understand</h3><p>We begin with the brief, the space and the way it needs to serve you.</p></article>
          <article><h3>Shape</h3><p>We develop a considered direction for layout, materials, colour, lighting and furnishings.</p></article>
          <article><h3>Refine</h3><p>We bring the elements into balance, paying attention to proportion and the details that complete the picture.</p></article>
        </div>
      </section>

      <section className="home-closing">
        <div className="home-closing-image">
          <Image src="/stitch/home-closing-detail.jpg" alt="Close-up of refined stone, timber and warm architectural lighting" fill sizes="100vw" />
        </div>
        <div className="home-closing-content">
          <h2>Let’s make your space mean something.</h2>
          <p>Whether you are shaping a home or reimagining a commercial environment, the conversation starts here.</p>
          <Link href="/contact" className="studio-cta">Start a conversation</Link>
        </div>
      </section>
    </main>
  );
}
