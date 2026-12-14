import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

export const metadata: Metadata = {
  title: "Our Approach",
  description: "Learn how Studio Mpho thinks about space, materials, lighting and the interior design process."
};

const considerations = [
  {
    title: "Space and flow",
    text: "A well-considered interior starts with how people move through it. We look at the relationship between rooms, the placement of furniture, circulation and the practical demands of daily use."
  },
  {
    title: "Material and texture",
    text: "Stone, timber, metal, glass and textiles each bring a different quality. The material palette is considered as a whole, balancing tone, texture, finish and the way surfaces meet."
  },
  {
    title: "Light and atmosphere",
    text: "Natural and artificial light shape how a room is experienced. Layered lighting can bring warmth, focus, softness or definition, while allowing materials and forms to read as intended."
  },
  {
    title: "Furniture and detail",
    text: "Scale, proportion and placement matter. Furniture, lighting, joinery and finishing details should feel connected to the architecture and to the way the space will be used."
  }
];

const stages = [
  ["01", "The conversation", "We begin by understanding the property, the people who use it and what the space needs to achieve. This is where priorities, expectations and the broad scope are discussed."],
  ["02", "The brief", "The brief brings together the practical requirements and the desired atmosphere. Existing conditions, spatial needs, preferences and constraints help guide the design response."],
  ["03", "The design direction", "The studio develops a considered direction for the space, bringing together layout, material character, colour, lighting and furnishings in a coherent way."],
  ["04", "The next stage", "Once the direction is agreed, the studio confirms the appropriate next steps and deliverables for the project. The scope is tailored to the needs of the brief."]
];

export default function ApproachPage() {
  return (
    <main className="inner-page approach-page">
      <section className="inner-page-heading section-shell">
        <h1>Thoughtful design, from the space outward.</h1>
        <div className="inner-page-intro">
          <p>Every decision has a role to play. Our approach connects the way a space works with the materials, light and details that give it character.</p>
        </div>
      </section>

      <section className="approach-opening section-shell">
        <div className="approach-opening-image">
          <Image src="/stitch/approach-material-studio.jpg" alt="An interior design material library with samples of stone, timber, metal and textiles" fill priority sizes="(max-width: 760px) 100vw, 62vw" />
        </div>
        <div className="approach-opening-copy">
          <h2>Design is more than what you see.</h2>
          <p>It is the way a room welcomes you, how naturally it supports its purpose and how its elements come together over time. The right design response considers both the feeling of a space and the practical details that make it work.</p>
        </div>
      </section>

      <section className="approach-considerations section-shell">
        <div className="approach-section-heading">
          <h2>What we consider.</h2>
          <p>Our work is guided by the relationship between architecture, use and atmosphere.</p>
        </div>
        <div className="approach-consideration-grid">
          {considerations.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-image-break">
        <div className="approach-image-break-photo">
          <Image src="/stitch/approach-lighting-detail.jpg" alt="A close detail of warm architectural lighting across textured stone and timber" fill sizes="100vw" />
        </div>
        <div className="approach-image-break-copy">
          <h2>Atmosphere lives in the details.</h2>
          <p>A considered finish, a thoughtful transition and the right quality of light can change the entire experience of a room.</p>
        </div>
      </section>

      <section className="approach-process section-shell">
        <div className="approach-section-heading">
          <h2>A clear way forward.</h2>
          <p>Each commission is different, but a good process creates clarity at every stage.</p>
        </div>
        <div className="approach-process-list">
          {stages.map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-privacy">
        <div className="section-shell approach-privacy-inner">
          <div>
            <h2>Good work deserves discretion.</h2>
            <p>Homes and workspaces are personal. We respect the privacy of our clients and do not assume that a space can be photographed, named or shared publicly. Rather than treating client interiors as advertising, this website focuses on the studio's services, thinking and approach to design.</p>
          </div>
          <Image src="/stitch/approach-spatial-plan.jpg" alt="Interior design plans and material samples arranged for a design discussion" width={720} height={560} />
        </div>
      </section>

      <section className="inner-page-cta section-shell">
        <div>
          <h2>Have a space you are thinking about?</h2>
          <p>Tell us what you need and what you would like the space to become.</p>
        </div>
        <ButtonWithIcon href="/contact" label="Start a conversation" />
      </section>
    </main>
  );
}
