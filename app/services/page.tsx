import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ButtonWithIcon from "@/components/ui/button-witn-icon";
import ServicesMorphCards from "@/components/services-morph-cards";

export const metadata: Metadata = {
  title: "Services",
  description: "Residential and commercial interior design services from Studio Mpho in Harare, Zimbabwe."
};

const residentialServices = [
  ["Interior concepts", "A clear design direction for atmosphere, colour, finishes and the overall character of your home."],
  ["Space planning", "Layouts that make considered use of the space, improve flow and support everyday living."],
  ["Materials and finishes", "A cohesive selection of surfaces, textures and details that give each room its depth."],
  ["Furniture and lighting", "Furniture, lighting and accessories considered in relation to scale, comfort and mood."],
];

const commercialServices = [
  ["Workplace interiors", "Environments that balance focus, collaboration, comfort and a clear sense of identity."],
  ["Retail and client-facing spaces", "A considered customer experience shaped through layout, material and atmosphere."],
  ["Hospitality interiors", "Welcoming spaces with a distinctive point of view and a thoughtful sense of arrival."],
  ["Interior refresh and renovation", "A new direction for existing spaces through planning, finishes, lighting and furnishing."],
];

function ServiceList({ items }: { items: string[][] }) {
  return (
    <div className="service-list">
      {items.map(([title, description]) => (
        <article key={title}>
          <h4>{title}</h4>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main id="main-content" className="inner-page services-page">
      <section className="inner-page-heading section-shell">
        <h1>Interiors, considered from every angle.</h1>
        <div className="inner-page-intro">
          <p>Studio Mpho works across residential and commercial interiors, bringing clarity to the brief and cohesion to the details.</p>
        </div>
      </section>

      <section className="services-feature section-shell" aria-label="Residential and commercial interior design">
        <div className="services-feature-heading">
          <h2>Two different settings. One considered approach.</h2>
          <p>Explore the services, the thinking and the detail behind each kind of space.</p>
        </div>
        <ServicesMorphCards />
        <p className="services-concept-note">The imagery shown is illustrative and communicates material and atmosphere direction. It is not presented as completed client work.</p>
      </section>

      <section className="service-capabilities section-shell">
        <div className="services-feature-heading">
          <h2>What the work can include.</h2>
          <p>The scope is shaped around the property, the brief and the level of design support required.</p>
        </div>
        <div className="service-capability-columns">
          <article id="residential" className="service-capability-card service-capability-card-residential" aria-labelledby="residential-services-title">
            <h3 id="residential-services-title">Residential interiors</h3>
            <p className="service-sector-lead">A home should feel unmistakably yours.</p>
            <p>From a single room to a more considered whole-home direction, we shape spaces around the people who live in them. The aim is a home that feels natural to move through, comfortable to inhabit and quietly distinctive.</p>
            <ServiceList items={residentialServices} />
            <ButtonWithIcon href="/contact?service=residential" label="Discuss a residential project" className="service-capability-cta" />
          </article>
          <article id="commercial" className="service-capability-card service-capability-card-commercial" aria-labelledby="commercial-services-title">
            <h3 id="commercial-services-title">Commercial interiors</h3>
            <p className="service-sector-lead">A space speaks before a word is said.</p>
            <p>For businesses, the interior is part of the experience. We consider how a space welcomes people, supports its purpose and expresses the character of the brand or organisation within it.</p>
            <ServiceList items={commercialServices} />
            <ButtonWithIcon href="/contact?service=commercial" label="Discuss a commercial project" className="service-capability-cta" />
          </article>
        </div>
      </section>

      <section className="service-process section-shell">
        <div>
          <h2>Good design starts with a good brief.</h2>
          <p>Every commission is different. The scope, deliverables and level of design support are shaped around the property, its purpose and what you need from the studio. We begin by understanding the space, then agree on the appropriate next steps.</p>
        </div>
        <div className="service-process-image">
          <Image src="/stitch/materials-still-life.jpg" alt="A curated arrangement of stone, timber, metal and fabric samples" fill sizes="(max-width: 760px) 100vw, 42vw" />
        </div>
      </section>

      <section className="inner-page-cta section-shell">
        <h2>Tell us what you are imagining.</h2>
        <ButtonWithIcon href="/contact" label="Start a conversation" />
      </section>
    </main>
  );
}
