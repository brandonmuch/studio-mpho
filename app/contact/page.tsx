import type { Metadata } from "next";
import Image from "next/image";
import { ProjectEnquiryForm } from "@/components/project-enquiry-form";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Studio Mpho about your space and the project you have in mind."
};

interface ContactPageProps {
  searchParams: Promise<{ project?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { project: projectSlug } = await searchParams;
  const project = projects.find((item) => item.slug === projectSlug);

  return (
    <main className="inner-page contact-page">
      <section className="inner-page-heading section-shell">
        <h1>Let's talk about your space.</h1>
        <div className="inner-page-intro">
          <p>Tell us what you are planning, where the project is located and the budget you have in mind. A considered brief is the first step towards a considered space.</p>
        </div>
      </section>

      <section className="contact-bento section-shell" aria-label="Contact Studio Mpho">
        <div className="contact-visual-grid">
          <article className="contact-visual-card contact-visual-main">
            <Image
              src="/stitch/the_creative_workspace.jpg"
              alt="A considered creative workspace with natural materials"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 38vw"
            />
            <div className="contact-visual-overlay" />
            <div className="contact-visual-copy">
              <h2>Good spaces begin with good conversations.</h2>
            </div>
          </article>
          <article className="contact-visual-card">
            <Image
              src="/stitch/the_dressing_suite.jpg"
              alt="Bespoke timber joinery and a considered dressing space"
              fill
              sizes="(max-width: 850px) 50vw, 19vw"
            />
            <div className="contact-visual-overlay" />
          </article>
          <article className="contact-visual-card">
            <Image
              src="/stitch/the_oxblood_residence.jpg"
              alt="Warm stone and deep oxblood interior finishes"
              fill
              sizes="(max-width: 850px) 50vw, 19vw"
            />
            <div className="contact-visual-overlay" />
          </article>
        </div>

        <div className="contact-form-panel">
          <ProjectEnquiryForm initialProject={project?.title ?? ""} />
        </div>
      </section>
    </main>
  );
}
