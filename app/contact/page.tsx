import type { Metadata } from "next";
import Image from "next/image";
import { ProjectEnquiryForm } from "@/components/project-enquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Begin a residential or commercial interior design enquiry with Studio Mpho in Harare."
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

const serviceTypes: Record<string, string> = {
  residential: "Residential interior",
  commercial: "Commercial interior",
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;
  const initialProjectType = service ? serviceTypes[service] ?? "" : "";

  return (
    <main id="main-content" className="inner-page contact-page">
      <section className="inner-page-heading section-shell">
        <h1>Every considered space begins with a conversation.</h1>
        <div className="inner-page-intro">
          <p>Tell us a little about the property, what you have in mind and what you would like the space to become. We welcome residential and commercial enquiries in Harare.</p>
        </div>
      </section>

      <section className="contact-bento section-shell" aria-label="Contact Studio Mpho">
        <div className="contact-visual-grid">
          <article className="contact-visual-card contact-visual-main">
            <Image src="/stitch/contact-interior.jpg" alt="A warmly layered interior with sculptural furniture and natural materials" fill priority sizes="(max-width: 850px) 100vw, 38vw" />
            <div className="contact-visual-overlay" />
            <div className="contact-visual-copy">
              <h2>Tell us what you want your space to feel like.</h2>
            </div>
          </article>
          <article className="contact-visual-card">
            <Image src="/stitch/contact-materials.jpg" alt="A tactile selection of interior material samples" fill sizes="(max-width: 850px) 50vw, 19vw" />
            <div className="contact-visual-overlay" />
          </article>
          <article className="contact-visual-card">
            <Image src="/stitch/contact-detail.jpg" alt="A close-up of refined joinery and natural stone detailing" fill sizes="(max-width: 850px) 50vw, 19vw" />
            <div className="contact-visual-overlay" />
          </article>
        </div>

        <div className="contact-form-panel">
          <ProjectEnquiryForm initialProjectType={initialProjectType} />
        </div>
      </section>
      <p className="contact-location section-shell">Studio Mpho · Harare, Zimbabwe</p>
    </main>
  );
}
