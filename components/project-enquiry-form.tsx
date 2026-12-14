"use client";

import { useMemo, useState } from "react";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

type Enquiry = {
  projectType: string;
  location: string;
  brief: string;
  timeline: string;
  budgetCurrency: string;
  budgetAmount: string;
  name: string;
  email: string;
  phone: string;
};

const projectTypes = [
  "Residential interior",
  "Commercial interior",
  "Workplace",
  "Retail or hospitality",
  "Renovation or redesign",
  "A single room",
  "Something else",
];

const timelines = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "More than 6 months away",
  "I am still exploring",
];

const emptyEnquiry: Enquiry = {
  projectType: "",
  location: "",
  brief: "",
  timeline: "",
  budgetCurrency: "",
  budgetAmount: "",
  name: "",
  email: "",
  phone: "",
};

export function ProjectEnquiryForm({ initialProject = "", initialProjectType = "" }: { initialProject?: string; initialProjectType?: string }) {
  const [step, setStep] = useState(0);
  const [enquiry, setEnquiry] = useState<Enquiry>(() => ({ ...emptyEnquiry, projectType: initialProjectType }));
  const [notice, setNotice] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const progress = useMemo(() => ((step + 1) / 6) * 100, [step]);
  const update = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => {
    setEnquiry((current) => ({ ...current, [key]: value }));
    setNotice("");
  };

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email);
  const canContinue = [
    Boolean(enquiry.projectType),
    Boolean(enquiry.location.trim()),
    Boolean(enquiry.brief.trim()),
    Boolean(enquiry.timeline),
    true,
    Boolean(enquiry.name.trim() && validEmail),
  ][step];

  const submitEnquiry = () => {
    const recipient = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    if (!recipient) {
      setNotice("The enquiry form still needs the studio's email address connected. Add NEXT_PUBLIC_CONTACT_EMAIL to the site environment before launch.");
      return;
    }

    const budget = enquiry.budgetCurrency && enquiry.budgetAmount
      ? enquiry.budgetCurrency + " " + enquiry.budgetAmount
      : "Not shared";
    const lines = [
      initialProject ? "Design direction: " + initialProject : "Design direction: Not specified",
      "Project type: " + enquiry.projectType,
      "Location: " + enquiry.location,
      "Project brief: " + enquiry.brief,
      "Ideal start: " + enquiry.timeline,
      "Indicative budget: " + budget,
      "Name: " + enquiry.name,
      "Email: " + enquiry.email,
      "Phone: " + (enquiry.phone || "Not provided"),
    ];

    const subject = encodeURIComponent("New Studio Mpho interior design enquiry");
    const body = encodeURIComponent(lines.join("\n\n"));
    window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="enquiry-success" role="status">
        <h2>Thank you for sharing your plans.</h2>
        <p>Your email app should open with the enquiry details ready to send to Studio Mpho.</p>
      </div>
    );
  }

  return (
    <section className="enquiry-form-card" aria-labelledby="enquiry-form-title">
      <div className="enquiry-form-top">
        <div>
          <p className="enquiry-step-label">Project enquiry</p>
          <h2 id="enquiry-form-title">Tell us about your space.</h2>
        </div>
        <span className="enquiry-step-count">{Math.round(progress)}%</span>
      </div>
      {initialProject && (
        <p className="enquiry-project-context">
          Inspired by <strong>{initialProject}</strong>
        </p>
      )}
      <div className="enquiry-progress" role="progressbar" aria-label="Enquiry completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
        <span style={{ width: progress + "%" }} />
      </div>

      <div className="enquiry-question" aria-live="polite">
        {step === 0 && (
          <>
            <h3>What kind of space are you planning?</h3>
            <p>Choose the option that best describes your project.</p>
            <div className="enquiry-choices">
              {projectTypes.map((choice) => (
                <button type="button" key={choice} className={enquiry.projectType === choice ? "enquiry-choice is-selected" : "enquiry-choice"} aria-pressed={enquiry.projectType === choice} onClick={() => update("projectType", choice)}>
                  {choice}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h3>Where is the project located?</h3>
            <p>Share the city, area and country so we can understand the setting.</p>
            <label className="enquiry-field">
              <span>Project location</span>
              <input autoFocus value={enquiry.location} onChange={(event) => update("location", event.target.value)} placeholder="City, area, country" />
            </label>
          </>
        )}

        {step === 2 && (
          <>
            <h3>What would you like the space to become?</h3>
            <p>Tell us what you want to change, create or improve. Include anything that helps us understand the feeling and function you have in mind.</p>
            <label className="enquiry-field">
              <span>Your project brief</span>
              <textarea autoFocus rows={6} value={enquiry.brief} onChange={(event) => update("brief", event.target.value)} placeholder="A few details about the space, your needs and the atmosphere you want to create." />
            </label>
          </>
        )}

        {step === 3 && (
          <>
            <h3>When would you like to begin?</h3>
            <p>This helps us understand your timing.</p>
            <div className="enquiry-choices">
              {timelines.map((choice) => (
                <button type="button" key={choice} className={enquiry.timeline === choice ? "enquiry-choice is-selected" : "enquiry-choice"} aria-pressed={enquiry.timeline === choice} onClick={() => update("timeline", choice)}>
                  {choice}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h3>Have you set an approximate budget?</h3>
            <p>This is optional. It helps us understand the scope you have in mind.</p>
            <div className="enquiry-budget-fields">
              <label className="enquiry-field">
                <span>Currency</span>
                <input autoFocus value={enquiry.budgetCurrency} onChange={(event) => update("budgetCurrency", event.target.value.toUpperCase())} placeholder="USD, ZAR, GBP" maxLength={8} />
              </label>
              <label className="enquiry-field">
                <span>Approximate budget</span>
                <input inputMode="decimal" type="number" min="1" step="any" value={enquiry.budgetAmount} onChange={(event) => update("budgetAmount", event.target.value)} placeholder="Enter amount" />
              </label>
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <h3>How can we reach you?</h3>
            <p>Share your details and the studio will follow up about your enquiry.</p>
            <div className="enquiry-contact-fields">
              <label className="enquiry-field">
                <span>Full name</span>
                <input autoFocus autoComplete="name" value={enquiry.name} onChange={(event) => update("name", event.target.value)} placeholder="Your name" />
              </label>
              <label className="enquiry-field">
                <span>Email address</span>
                <input type="email" autoComplete="email" value={enquiry.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" />
              </label>
              <label className="enquiry-field">
                <span>Phone number <small>Optional</small></span>
                <input type="tel" autoComplete="tel" value={enquiry.phone} onChange={(event) => update("phone", event.target.value)} placeholder="Your phone number" />
              </label>
            </div>
          </>
        )}
      </div>

      {notice && <p className="enquiry-notice" role="alert">{notice}</p>}

      <div className="enquiry-form-actions">
        <button type="button" className="enquiry-back" disabled={step === 0} onClick={() => { setStep((current) => Math.max(0, current - 1)); setNotice(""); }}>Back</button>
        {step < 5 ? (
          <ButtonWithIcon label="Continue" className="enquiry-next" disabled={!canContinue} onClick={() => setStep((current) => Math.min(5, current + 1))} />
        ) : (
          <ButtonWithIcon label="Submit enquiry" className="enquiry-next" disabled={!canContinue} onClick={submitEnquiry} />
        )}
      </div>
      <p className="enquiry-privacy-note">Your details are used only to respond to this project enquiry.</p>
    </section>
  );
}
