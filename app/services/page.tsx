import type { Metadata } from "next";
import { AnimatedList, type AnimatedListItem } from "@/components/ui/animated-list";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

export const metadata: Metadata = {
  title: "Services",
  description: "Interior design, spatial planning, material selection and renovation detailing from Studio Mpho."
};

const serviceItems: AnimatedListItem[] = [
  {
    id: "interior-design",
    title: "Interior design",
    description: "A cohesive direction for colour, atmosphere, furniture and finishes.",
    image: "/stitch/the_walnut_residence.jpg",
    imageAlt: "A warm walnut living room with layered natural textures"
  },
  {
    id: "spatial-planning",
    title: "Spatial planning",
    description: "Balanced layouts, clear circulation and thoughtful room relationships.",
    image: "/stitch/the_residential_courtyard.jpg",
    imageAlt: "A considered residential courtyard"
  },
  {
    id: "material-selection",
    title: "Material selection",
    description: "A tactile palette of stone, timber, textiles and considered finishes.",
    image: "/stitch/the_oxblood_residence.jpg",
    imageAlt: "An oxblood and stone interior material palette"
  },
  {
    id: "renovations-detailing",
    title: "Renovations and detailing",
    description: "Joinery, finishing details and material transitions that complete a space.",
    image: "/stitch/the_dressing_suite.jpg",
    imageAlt: "A bespoke dressing suite with tailored joinery"
  },
  {
    id: "furniture-finishes",
    title: "Furniture and finishes",
    description: "Furniture scale, upholstery and finish choices considered together.",
    image: "/stitch/the_curated_lounge.jpg",
    imageAlt: "A curated lounge with tactile upholstery and walnut"
  },
  {
    id: "room-flow",
    title: "Room flow",
    description: "Clear circulation and practical relationships between adjoining spaces.",
    image: "/stitch/the_entrance_hall.jpg",
    imageAlt: "A considered architectural entrance hall"
  },
  {
    id: "colour-texture",
    title: "Colour and texture",
    description: "A balanced mix of surface, tone and tactile detail.",
    image: "/stitch/the_material_library.jpg",
    imageAlt: "A curated interior material library"
  },
  {
    id: "joinery-details",
    title: "Joinery details",
    description: "Thoughtful cabinetry, transitions and finishing details.",
    image: "/stitch/bespoke_architectural_joinery.jpg",
    imageAlt: "Bespoke architectural joinery"
  }
];

export default function ServicesPage() {
  return (
    <main className="inner-page services-page">
      <section className="inner-page-heading section-shell services-page-heading">
        <h1>Services.</h1>
        <div className="inner-page-intro">
          <p>From spatial planning to the final material choices, every part of the process contributes to a cohesive interior.</p>
        </div>
      </section>

      <section className="services-bento section-shell" aria-label="Studio Mpho interior design services">
        <AnimatedList
          items={serviceItems}
          initialCount={4}
          maxItems={4}
          interval={7600}
          height="auto"
          gap={16}
          duration={0.42}
          pauseOnHover
          radius={18}
          intro
          accentColor="#896b4a"
          cardColor="#1a1a1a"
          theme="dark"
          className="services-feed-list"
        />
      </section>

      <section className="inner-page-cta section-shell">
        <h2>Have a space in mind?</h2>
        <ButtonWithIcon href="/contact" label="Let's Collaborate" />
      </section>
    </main>
  );
}
