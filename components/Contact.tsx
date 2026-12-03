"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState } from "react";
import { requirementCategories, site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type FormState = {
  name: string;
  phone: string;
  email: string;
  company: string;
  requirement: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type PreparedEnquiry = {
  whatsapp: string;
  mailto: string;
  name: string;
  requirement: string;
};

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  company: "",
  requirement: "",
  message: "",
  website: "",
};

const fieldIds: Record<string, string> = {
  name: "contact-name",
  phone: "contact-phone",
  email: "contact-email",
  company: "contact-company",
  requirement: "contact-requirement",
  message: "contact-message",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState("");
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const mountedAt = useRef(Date.now());

  function updateField(key: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setFormError("");
  }

  function validate() {
    const nextErrors: FormErrors = {};
    const digits = form.phone.replace(/\D/g, "");

    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.requirement) {
      nextErrors.requirement = "Please select a requirement.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please add a short note about the requirement.";
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.website.trim()) return;

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(fieldIds[firstField])?.focus();
      return;
    }

    if (Date.now() - mountedAt.current < 2500) {
      setFormError("Please take a moment to review your details before submitting.");
      return;
    }

    const body = [
      "New enquiry via the Samarth Enterprises website",
      "",
      `Name: ${form.name}`,
      form.company.trim() ? `Company / project: ${form.company}` : null,
      `Phone: ${form.phone}`,
      form.email.trim() ? `Email: ${form.email}` : null,
      `Requirement: ${form.requirement}`,
      "",
      "Requirement details:",
      form.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`;
    const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(
      `Website enquiry — ${form.requirement}`,
    )}&body=${encodeURIComponent(body)}`;

    setPrepared({
      whatsapp: whatsappUrl,
      mailto: mailtoUrl,
      name: form.name,
      requirement: form.requirement,
    });
    setFormError("");

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function resetForm() {
    setForm(initialForm);
    setErrors({});
    setFormError("");
    setPrepared(null);
    mountedAt.current = Date.now();
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-offwhite py-24 md:py-32 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          index="10"
          label="Contact"
          meta="Bhandup West / Mumbai"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2
                  id="contact-heading"
                  className="font-display text-[clamp(2.4rem,5.2vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.05em]"
                >
                  LET&apos;S TALK
                  <br />
                  ABOUT YOUR
                  <br />
                  <span className="text-brand">REQUIREMENT.</span>
                </h2>
                <p className="mt-7 max-w-sm text-sm leading-relaxed text-body">
                  Share a few details about the site, the equipment or the
                  service you need. The team will get back to you with the next
                  step.
                </p>
              </Reveal>

              <Reveal delay={0.12} className="mt-10 border-t border-line">
                <a
                  href={site.phoneHref}
                  className="group flex items-start gap-4 border-b border-line py-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <Phone aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-body/55">Phone</span>
                    <span className="mt-1 block text-sm font-semibold text-charcoal">
                      {site.phoneDisplay}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-body/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </a>

                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 border-b border-line py-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-body/55">WhatsApp</span>
                    <span className="mt-1 block text-sm font-semibold text-charcoal">
                      Message the team
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-body/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </a>

                <a
                  href={site.emailHref}
                  className="group flex items-start gap-4 border-b border-line py-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-body/55">Email</span>
                    <span className="mt-1 block break-all text-sm font-semibold text-charcoal">
                      {site.email}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-body/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </a>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.addressDisplay)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 py-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-body/55">Address</span>
                    <span className="mt-1 block max-w-xs text-sm font-semibold leading-relaxed text-charcoal">
                      {site.addressDisplay}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-body/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </a>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border border-line bg-white">
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-8">
                <span className="eyebrow text-charcoal">Enquiry form</span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-body/55">
                  Direct enquiry
                </span>
              </div>

              <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait" initial={false}>
                  {prepared ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      aria-live="polite"
                      className="flex min-h-[430px] flex-col justify-center py-6"
                    >
                      <span className="flex h-12 w-12 items-center justify-center bg-brand text-white">
                        <WhatsAppIcon className="h-5 w-5" />
                      </span>
                      <p className="mt-6 eyebrow text-brand">Enquiry prepared</p>
                      <h3 className="mt-3 font-display text-3xl font-bold leading-[1] tracking-[-0.04em] sm:text-4xl">
                        Ready to send.
                      </h3>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-body">
                        Thanks, {prepared.name}. Your details for{" "}
                        <span className="font-semibold text-charcoal">
                          {prepared.requirement}
                        </span>{" "}
                        have been prepared in a WhatsApp message. Send it in
                        WhatsApp to reach the team directly — no message is sent
                        automatically.
                      </p>

                      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                        <a
                          href={prepared.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center justify-center gap-3 bg-charcoal px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-brand"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Open WhatsApp
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                        <a
                          href={prepared.mailto}
                          className="inline-flex items-center justify-center gap-3 border border-line px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:border-charcoal"
                        >
                          <Mail aria-hidden="true" className="h-4 w-4" />
                          Send by email
                        </a>
                      </div>

                      <p className="mt-5 text-[11px] leading-relaxed text-body/70">
                        If WhatsApp did not open, use the button above. You can
                        also call{" "}
                        <a
                          href={site.phoneHref}
                          className="font-semibold text-charcoal underline decoration-line underline-offset-4"
                        >
                          {site.phoneDisplay}
                        </a>
                        .
                      </p>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-7 inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-body transition-colors duration-300 hover:text-charcoal"
                      >
                        Prepare another enquiry
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      noValidate
                      onSubmit={handleSubmit}
                      className="relative"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-name" className="field-label">
                            Name <span className="text-brand">*</span>
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={form.name}
                            onChange={(event) =>
                              updateField("name", event.target.value)
                            }
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={
                              errors.name ? "contact-name-error" : undefined
                            }
                            className="field-input"
                            placeholder="Your name"
                          />
                          {errors.name ? (
                            <p
                              id="contact-name-error"
                              className="mt-1.5 text-[10px] font-medium text-brand"
                            >
                              {errors.name}
                            </p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="contact-phone" className="field-label">
                            Phone <span className="text-brand">*</span>
                          </label>
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            required
                            value={form.phone}
                            onChange={(event) =>
                              updateField("phone", event.target.value)
                            }
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={
                              errors.phone ? "contact-phone-error" : undefined
                            }
                            className="field-input"
                            placeholder="+91 00000 00000"
                          />
                          {errors.phone ? (
                            <p
                              id="contact-phone-error"
                              className="mt-1.5 text-[10px] font-medium text-brand"
                            >
                              {errors.phone}
                            </p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="field-label">
                            Email{" "}
                            <span className="font-normal tracking-normal text-body/50">
                              (optional)
                            </span>
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={(event) =>
                              updateField("email", event.target.value)
                            }
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email ? "contact-email-error" : undefined
                            }
                            className="field-input"
                            placeholder="you@company.com"
                          />
                          {errors.email ? (
                            <p
                              id="contact-email-error"
                              className="mt-1.5 text-[10px] font-medium text-brand"
                            >
                              {errors.email}
                            </p>
                          ) : null}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-company"
                            className="field-label"
                          >
                            Company / project{" "}
                            <span className="font-normal tracking-normal text-body/50">
                              (optional)
                            </span>
                          </label>
                          <input
                            id="contact-company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            value={form.company}
                            onChange={(event) =>
                              updateField("company", event.target.value)
                            }
                            className="field-input"
                            placeholder="Company or site name"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="contact-requirement"
                            className="field-label"
                          >
                            Requirement <span className="text-brand">*</span>
                          </label>
                          <select
                            id="contact-requirement"
                            name="requirement"
                            required
                            value={form.requirement}
                            onChange={(event) =>
                              updateField("requirement", event.target.value)
                            }
                            aria-invalid={Boolean(errors.requirement)}
                            aria-describedby={
                              errors.requirement
                                ? "contact-requirement-error"
                                : undefined
                            }
                            className={`field-input ${
                              form.requirement ? "" : "text-body"
                            }`}
                          >
                            <option value="">Select a requirement</option>
                            {requirementCategories.map((category) => (
                              <option key={category} value={category}>
                                {category}
                              </option>
                            ))}
                          </select>
                          {errors.requirement ? (
                            <p
                              id="contact-requirement-error"
                              className="mt-1.5 text-[10px] font-medium text-brand"
                            >
                              {errors.requirement}
                            </p>
                          ) : null}
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="contact-message"
                            className="field-label"
                          >
                            Requirement details{" "}
                            <span className="text-brand">*</span>
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            required
                            rows={4}
                            value={form.message}
                            onChange={(event) =>
                              updateField("message", event.target.value)
                            }
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={
                              errors.message ? "contact-message-error" : undefined
                            }
                            className="field-input resize-y"
                            placeholder="Tell us about the site, equipment, quantity or service required."
                          />
                          {errors.message ? (
                            <p
                              id="contact-message-error"
                              className="mt-1.5 text-[10px] font-medium text-brand"
                            >
                              {errors.message}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
                      >
                        <label htmlFor="contact-website">Website</label>
                        <input
                          id="contact-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.website}
                          onChange={(event) =>
                            updateField("website", event.target.value)
                          }
                        />
                      </div>

                      {formError ? (
                        <p
                          role="alert"
                          className="mt-5 border border-brand/25 bg-brand/5 px-4 py-3 text-[11px] font-medium leading-relaxed text-brand"
                        >
                          {formError}
                        </p>
                      ) : null}

                      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-[19rem] text-[10px] leading-relaxed text-body/75">
                          Submitting prepares a WhatsApp message with your
                          details. Nothing is sent automatically.
                        </p>
                        <button
                          type="submit"
                          className="group inline-flex items-center justify-center gap-3 bg-charcoal px-6 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-brand"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Prepare enquiry
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
