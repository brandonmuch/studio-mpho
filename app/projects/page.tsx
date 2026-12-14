import type { Metadata } from "next";
import { DepthCard } from "@/components/ui/depth-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Interior concepts, material direction and spatial studies from Studio Mpho."
};

export default function ProjectsPage() {
  return (
    <main className="inner-page projects-index-page">
      <section className="inner-page-heading section-shell">
        <h1>Selected interiors.</h1>
        <div className="inner-page-intro">
          <p>Explore spaces shaped by proportion, natural materials, colour and considered detailing.</p>
        </div>
      </section>
      <section className="projects-index-list section-shell">
        <div className="project-grid">
          {projects.map((project) => (
            <DepthCard
              key={project.slug}
              href={"/projects/" + project.slug}
              image={project.image}
              imageAlt={project.title}
              title={project.title}
              ariaLabel={"View " + project.title}
              className="project-card"
              maxRotation={3.5}
              maxTranslation={3}
              disableOnMobile
              respectReducedMotion
              spotlight={false}
              borderRadius="18px"
            />
          ))}
        </div>
        <p className="project-disclaimer">These images are visual concepts created to communicate design direction. Final materials, products and project details are confirmed against each brief.</p>
      </section>
    </main>
  );
}
