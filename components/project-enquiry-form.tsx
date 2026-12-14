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
  "Commercial space",
  "Hospitality",
  "Retail",
  "Renovation or redesign",
  "Furniture and styling",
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

export function ProjectEnquiryForm({ initialProject = "" }: { initialProject?: string }) {
  const [step, setStep] = useState(0);
  const [enquiry, setEnquiry] = useState<Enquiry>(emptyEnquiry);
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
    Boolean(enquiry.budgetCurrency.trim() && Number(enquiry.budgetAmount) > 0),
    Boolean(enquiry.name.trim() && validEmail),
  ][step];

  const submitEnquiry = () => {
    const recipient = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    if (!recipient) {
      setNotice("The enquiry form is designed and ready, but the studio's recipient email has not been connected yet. Add NEXT_PUBLIC_CONTACT_EMAIL to the site environment before accepting enquiries.");
      return;
    }

    const lines = [
      initialProject ? `Project that inspired the enquiry: ${initialProject}` : "Project that inspired the enquiry: Not specified",
      `Project type: ${enquiry.projectType}`,
      `Location: ${enquiry.location}`,
      `Project brief: ${enquiry.brief}`,
      `Ideal start: ${enquiry.timeline}`,
      `Budget: ${enquiry.budgetCurrency} ${enquiry.budgetAmount}`,
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone || "Not provided"}`,
    ];

    const subject = encodeURIComponent("New Studio Mpho project enquiry");
    const body = encodeURIComponent(lines.join("\n\n"));
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="enquiry-success" role="status">
        <p className="enquiry-step-label">Enquiry prepared</p>
        <h2>Thank you for sharing your plans.</h2>
        <p>Your email app should open with the project details ready to send to Studio Mpho.</p>
      </div>
    );
  }

  return (
    <section className="enquiry-form-card" aria-labelledby="enquiry-form-title">
      <div className="enquiry-form-top">
        <div>
          <p className="enquiry-step-label">Project enquiry</p>
          <h2 id="enquiry-form-title">A little about your space.</h2>
        </div>
        <span className="enquiry-step-count">{Math.round(progress)}%</span>
      </div>
      {initialProject && (
        <p className="enquiry-project-context">
          Enquiring after <strong>{initialProject}</strong>
        </p>
      )}
      <div className="enquiry-progress" role="progressbar" aria-label="Enquiry completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="enquiry-question" aria-live="polite">
        {step === 0 && (
          <>
            <h3>What kind of project are you planning?</h3>
            <p>Choose the option that best describes the space.</p>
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
            <p>Share the city, area and country so the studio can understand the setting.</p>
            <label className="enquiry-field">
              <span>Project location</span>
              <input autoFocus value={enquiry.location} onChange={(event) => update("location", event.target.value)} placeholder="City, area, country" />
            </label>
          </>
        )}

        {step === 2 && (
          <>
            <h3>Tell us what you have in mind.</h3>
            <p>What would you like to change, create or improve? Include anything that will help explain your vision.</p>
            <label className="enquiry-field">
              <span>A few details about the project</span>
              <textarea autoFocus rows={6} value={enquiry.brief} onChange={(event) => update("brief", event.target.value)} placeholder="Tell us about the space, your needs and the feeling you want it to have." />
            </label>
          </>
        )}

        {step === 3 && (
          <>
            <h3>When would you like to begin?</h3>
            <p>This helps the studio understand your timing.</p>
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
            <h3>What budget have you allocated?</h3>
            <p>Please share an approximate project budget. This is required so the studio can assess the scope realistically.</p>
            <div className="enquiry-budget-fields">
              <label className="enquiry-field">
                <span>Currency</span>
                <input autoFocus value={enquiry.budgetCurrency} onChange={(event) => update("budgetCurrency", event.target.value.toUpperCase())} placeholder="e.g. USD, ZAR, GBP" maxLength={8} />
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
            <h3>How can the studio reach you?</h3>
            <p>Share your details and Jabez can follow up about the project.</p>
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
      <p className="enquiry-privacy-note">Your project details are only used to respond to this enquiry.</p>
    </section>
  );
}
