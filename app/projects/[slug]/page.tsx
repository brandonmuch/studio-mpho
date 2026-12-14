import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonWithIcon from "@/components/ui/button-witn-icon";
import ProjectGallery from "@/components/project-gallery";
import { projects } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? { title: project.title, description: project.description }
    : { title: "Project not found" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main className="project-page">
      <section className="project-cover">
        <nav className="project-page-top" aria-label="Breadcrumb">
          <ol className="project-breadcrumb">
            <li><Link href="/projects">Projects</Link></li>
            <li className="project-breadcrumb-separator" aria-hidden="true">/</li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>
        <div className="project-cover-media" aria-hidden="true">
          <Image src={project.image} alt="" fill priority sizes="100vw" className="project-cover-image" />
          <div className="project-cover-overlay" />
        </div>
        <div className="project-cover-content">
          <h1>{project.title}</h1>
          <span>{project.description}</span>
        </div>
      </section>
      <section className="project-bento-wrap">
        <section className="project-showcase" aria-labelledby="project-showcase-title">
          <header className="project-showcase-heading">
            <div>
              <h2 id="project-showcase-title">A closer look at the space.</h2>
            </div>
            <p>{project.overview}</p>
          </header>
          <ProjectGallery title={project.title} images={project.gallery} />
        </section>

        <section className="project-detail-grid" aria-label="Project design details">
          <article className="project-design-direction">
            <h2>Designed around the way the space should feel.</h2>
            <p>{project.approach}</p>
          </article>
          <section className="project-materials" aria-labelledby="project-materials-title">
            <h2 id="project-materials-title">The material palette.</h2>
            <div className="project-material-list">
              {project.materials.map((material) => (
                <article className="project-material-item" key={material.name}>
                  <span className="project-material-swatch" style={{ backgroundColor: material.color }} aria-hidden="true" />
                  <div>
                    <h3>{material.name}</h3>
                    <p>{material.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section className="project-enquiry-cta">
          <div>
            <h2>Let's make it considered.</h2>
            <p>Tell us about your space, your plans and the budget you have in mind.</p>
          </div>
          <ButtonWithIcon href={"/contact?project=" + project.slug} label="Start a Project" />
        </section>
        <Link href={"/projects/" + nextProject.slug} className="next-project-link">Next project: {nextProject.title}</Link>
      </section>
    </main>
  );
}
