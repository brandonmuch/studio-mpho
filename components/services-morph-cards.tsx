"use client";

import { useRouter } from "next/navigation";
import ReadingMorphCard, { type ReadingScene, type ReadingStat } from "@/components/ui/reading-morph-card";

type ServiceCardData = {
  id: string;
  title: string;
  descriptor: string;
  synopsis: string;
  stats: ReadingStat[];
  scenes: ReadingScene[];
};

const serviceCards: ServiceCardData[] = [
  {
    id: "residential",
    title: "Residential interiors",
    descriptor: "Private homes · Personal spaces",
    synopsis: "From a single room to an entire home, the design considers how you live, what you value and how you want each space to feel. Spatial flow, material character, furniture and lighting are brought together into a cohesive direction that feels personal rather than prescribed.",
    stats: [
      { value: "01", label: "Space planning" },
      { value: "02", label: "Materials" },
      { value: "03", label: "Furniture & light" },
      { value: "04", label: "Finishes", restOnly: true },
    ],
    scenes: [
      { src: "/stitch/home-residential.jpg", alt: "A warm contemporary residential interior with sculptural furniture and natural materials" },
      { src: "/stitch/service-residential-bedroom.jpg", alt: "A tranquil bedroom concept with layered linen, dark timber and gentle lighting" },
      { src: "/stitch/service-residential-kitchen.jpg", alt: "A refined residential kitchen concept with tactile stone and timber cabinetry" },
      { src: "/stitch/service-residential-detail.jpg", alt: "A close-up of residential joinery, stone and tactile fabric finishes" },
    ],
  },
  {
    id: "commercial",
    title: "Commercial interiors",
    descriptor: "Workplaces · Retail · Hospitality",
    synopsis: "Commercial environments need to work hard and communicate clearly. We consider the experience of staff, customers and visitors, shaping layouts and material directions around the purpose of the business, the way people use the space and the impression it should leave.",
    stats: [
      { value: "01", label: "Workplaces" },
      { value: "02", label: "Retail" },
      { value: "03", label: "Hospitality" },
      { value: "04", label: "Refresh", restOnly: true },
    ],
    scenes: [
      { src: "/stitch/home-commercial.jpg", alt: "A premium commercial interior concept with layered lighting and tailored furnishings" },
      { src: "/stitch/service-commercial-workplace.jpg", alt: "A considered workplace concept with warm timber, meeting spaces and integrated lighting" },
      { src: "/stitch/service-commercial-hospitality.jpg", alt: "A sophisticated hospitality lounge concept with sculptural seating and stone finishes" },
      { src: "/stitch/service-commercial-retail.jpg", alt: "A premium retail interior concept with architectural display joinery and warm materials" },
    ],
  },
];

export default function ServicesMorphCards() {
  const router = useRouter();

  return (
    <div className="services-morph-grid">
      {serviceCards.map((service) => (
        <article className="services-morph-item" key={service.id}>
          <ReadingMorphCard
            title={service.title}
            author={service.descriptor}
            synopsis={service.synopsis}
            stats={service.stats}
            scenes={service.scenes}
            resumeLabel="Discuss this service"
            onResume={() => router.push("/contact?service=" + service.id)}
            width="100%"
            height="min(590px, calc(100svh - 110px))"
            fontHref={null}
          />
          <p className="services-morph-hint">Hover, focus or tap to explore</p>
        </article>
      ))}
    </div>
  );
}
