import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonWithIcon from "@/components/ui/button-witn-icon";
import { projects } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = projects.find((entry) => entry.slug === slug);
  return item
    ? { title: item.title, description: item.description }
    : { title: "Design direction not found" };
}

export default async function DesignDirectionPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.slug === slug);
  if (index < 0) notFound();

  const item = projects[index];
  const nextItem = projects[(index + 1) % projects.length];

  return (
    <main className="direction-detail-page">
      <section className="direction-cover">
        <nav className="project-page-top" aria-label="Breadcrumb">
          <ol className="project-breadcrumb">
            <li><Link href="/projects">Design directions</Link></li>
            <li className="project-breadcrumb-separator" aria-hidden="true">/</li>
            <li aria-current="page">{item.title}</li>
          </ol>
        </nav>
        <div className="direction-cover-image">
          <Image src={item.image} alt={item.description} fill priority sizes="100vw" />
          <div className="direction-cover-overlay" />
        </div>
        <div className="direction-cover-copy">
          <h1>{item.title}</h1>
          <span>{item.description}</span>
          <p>{item.category}</p>
        </div>
      </section>

      <section className="direction-detail-content">
        <p className="direction-disclaimer">An illustrative design study. This is a visual exploration, not a completed Studio Mpho client project.</p>
        <div className="direction-overview">
          <h2>The feeling behind the space.</h2>
          <p>{item.overview}</p>
        </div>
        <div className="direction-gallery">
          {item.gallery.map((src, index) => (
            <div className="direction-gallery-image" key={src}>
              <Image src={src} alt={item.title + " material and interior detail " + (index + 1)} fill sizes="(max-width: 760px) 100vw, 50vw" />
            </div>
          ))}
        </div>
        <div className="direction-lower-grid">
          <article className="direction-approach">
            <h2>Design approach</h2>
            <p>{item.approach}</p>
            <p>{item.detailNote}</p>
          </article>
          <section className="direction-materials">
            <h2>Material direction</h2>
            <div className="direction-material-list">
              {item.materials.map((material) => (
                <article key={material.name} className="direction-material">
                  <span style={{ backgroundColor: material.color }} aria-hidden="true" />
                  <div><h3>{material.name}</h3><p>{material.description}</p></div>
                </article>
              ))}
            </div>
          </section>
        </div>
        <section className="direction-enquiry">
          <div>
            <h2>Have a space of your own in mind?</h2>
            <p>Let's create a direction that responds to your space, your needs and your point of view.</p>
          </div>
          <ButtonWithIcon href={"/contact?project=" + item.slug} label="Discuss your space" />
        </section>
        <Link href={"/projects/" + nextItem.slug} className="next-project-link">Explore next: {nextItem.title}</Link>
      </section>
    </main>
  );
}
