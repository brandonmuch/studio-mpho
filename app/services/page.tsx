import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

export const metadata: Metadata = {
  title: "Services",
  description: "Residential and commercial interior design services from Studio Mpho in Harare, Zimbabwe."
};

const residentialServices = [
  ["Interior concepts", "A clear design direction for atmosphere, colour, finishes and the overall character of your home."],
  ["Space planning", "Layouts that make considered use of the space, improve flow and support everyday living."],
  ["Materials and finishes", "A cohesive selection of surfaces, textures and details that give each room its depth."],
  ["Furniture and lighting direction", "Furniture, lighting and accessories considered in relation to scale, comfort and mood."],
];

const commercialServices = [
  ["Workplace interiors", "Environments that balance focus, collaboration, comfort and a clear sense of identity."],
  ["Retail and client-facing spaces", "A considered customer experience shaped through layout, material and atmosphere."],
  ["Hospitality interiors", "Welcoming spaces with a distinctive point of view and a thoughtful sense of arrival."],
  ["Interior refresh and renovation concepts", "A new direction for existing spaces through planning, finishes, lighting and furnishing."],
];

export default function ServicesPage() {
  return (
    <main className="inner-page services-page">
      <section className="inner-page-heading section-shell">
        <h1>Interiors, considered from every angle.</h1>
        <div className="inner-page-intro">
          <p>Studio Mpho works across residential and commercial interiors, bringing clarity to the brief and cohesion to the details.</p>
        </div>
      </section>

      <section id="residential" className="service-sector section-shell">
        <div className="service-sector-image">
          <Image src="/stitch/home-residential.jpg" alt="Residential interior concept with warm timber, natural stone and layered textiles" fill sizes="(max-width: 760px) 100vw, 52vw" />
        </div>
        <div className="service-sector-copy">
          <h2>Residential interiors</h2>
          <p className="service-sector-lead">A home should feel unmistakably yours.</p>
          <p>From a single room to a more considered whole-home direction, we shape spaces around the people who live in them. The aim is a home that feels natural to move through, comfortable to inhabit and quietly distinctive.</p>
          <div className="service-list">
            {residentialServices.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
          <Link href="/contact" className="text-link">Discuss a residential project</Link>
        </div>
      </section>

      <section id="commercial" className="service-sector service-sector-reverse section-shell">
        <div className="service-sector-image">
          <Image src="/stitch/home-commercial.jpg" alt="Commercial interior concept with architectural lighting and tailored furnishings" fill sizes="(max-width: 760px) 100vw, 52vw" />
        </div>
        <div className="service-sector-copy">
          <h2>Commercial interiors</h2>
          <p className="service-sector-lead">A space speaks before a word is said.</p>
          <p>For businesses, the interior is part of the experience. We consider how a space welcomes people, supports its purpose and expresses the character of the brand or organisation within it.</p>
          <div className="service-list">
            {commercialServices.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
          <Link href="/contact" className="text-link">Discuss a commercial project</Link>
        </div>
      </section>

      <section className="service-process section-shell">
        <div>
          <h2>Good design starts with a good brief.</h2>
          <p>Every commission is different. The scope, deliverables and level of design support are shaped around the property, its purpose and what you need from the studio.</p>
        </div>
        <div className="service-process-image">
          <Image src="/stitch/materials-still-life.jpg" alt="Material samples arranged for an interior design concept" fill sizes="(max-width: 760px) 100vw, 42vw" />
        </div>
      </section>

      <section className="inner-page-cta section-shell">
        <h2>Tell us what you are imagining.</h2>
        <ButtonWithIcon href="/contact" label="Start a conversation" />
      </section>
    </main>
  );
}
