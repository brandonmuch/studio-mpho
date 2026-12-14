import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Design Directions",
  description: "Explore residential and commercial interior design directions by Studio Mpho, Harare."
};

export default function DesignDirectionsPage() {
  return (
    <main className="inner-page design-directions-page">
      <section className="inner-page-heading section-shell">
        <h1>Design directions.</h1>
        <div className="inner-page-intro">
          <p>A glimpse into the worlds of material, mood and spatial character that inform our approach to interiors.</p>
        </div>
      </section>

      <section className="design-directions-intro section-shell">
        <p>These studies are a way to explore possibilities: how a room might feel, how materials might meet and how a design language can respond to a particular setting.</p>
        <p>They are illustrative concepts, not a record of completed client projects. Every commission begins with its own brief.</p>
      </section>

      <section className="design-directions-grid section-shell" aria-label="Interior design concept studies">
        {projects.map((item) => (
          <Link key={item.slug} href={"/projects/" + item.slug} className="direction-card">
            <div className="direction-card-image">
              <Image src={item.image} alt={item.description} fill sizes="(max-width: 760px) 100vw, 50vw" />
            </div>
            <div className="direction-card-copy">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <span className="direction-card-category">{item.category}</span>
              <strong>Explore this direction</strong>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
